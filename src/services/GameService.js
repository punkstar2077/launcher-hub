const childProcess = require("child_process");
const ValidationUtils = require('../utils/ValidationUtils');

/**
* Service to manage the execution and monitoring of RAGEMP
*/
class GameService {
  constructor(windowService, systemService, authService) {
    this.windowService = windowService;
    this.systemService = systemService;
    this.authService = authService;
    this.ragempPath = "C:/GTAHub/RAGEMP";
    this.ragempClientDataPath = "C:/GTAHub/RAGEMP/clientdata";
    this.rageProcessPid = null;
    this.serverIDs = ["hub1", "hub2", "hub3"];
    this.serverIPs = {
      hub1: "mundo1.gtahub.gg",
      hub2: "mundo2.gtahub.gg",
      hub3: "mundo3.gtahub.gg",
    };
  }

  /**
   * Initializes the service
   */
  initialize() {
    return true;
  }

  /**
   * Starts the game with the specified server
   * @param {string} serverID - Server ID
   */
  playGame(serverID) {
    this.windowService.runInBrowser("VM.setLoadingGame(true)");

    let playIP = this.serverIPs[serverID];
    this.systemService.setServerId(serverID);
    
    if (!playIP) {
      console.error("Unable to find serverIP for " + serverID);
      this.windowService.runInBrowser("VM.setLoadingGame(false)");
      return;
    }

    let ipCmd =
      "reg add HKEY_CURRENT_USER\\SOFTWARE\\RAGE-MP /v launch2.ip /t REG_SZ /d " +
      playIP +
      " /f";
    let portCmd =
      "reg add HKEY_CURRENT_USER\\SOFTWARE\\RAGE-MP /v launch2.port /t REG_SZ /d 22005 /f";
    let nameCmd =
      'reg add HKEY_CURRENT_USER\\SOFTWARE\\RAGE-MP /v player_name /t REG_SZ /d "launcher:WeirdNewbie" /f';

    childProcess.exec(nameCmd, (err, stdout, stderr) => {
      if (err) {
        ValidationUtils.reportError(err, "name cmd", this.windowService.getWindow());
        return;
      }
    });

    console.log("Setting ip...");
    childProcess.exec(ipCmd, (err, stdout, stderr) => {
      if (err) {
        ValidationUtils.reportError(err, "ip cmd", this.windowService.getWindow());
        return;
      }

      console.log("Setting port...");
      childProcess.exec(portCmd, (err1, stdout1, stderr1) => {
        if (err1) {
          ValidationUtils.reportError(err1, "port cmd", this.windowService.getWindow());
          return;
        }

        console.log("Run updater.exe...");
        this.runRage();
      });
    });
  }

  /**
   * Runs RAGEMP
   */
  runRage() {
    childProcess.execFile(
      this.ragempPath + "/updater.exe",
      { cwd: this.ragempPath },
      (err2, data) => {
        if (err2) {
          this.windowService.runInBrowser("VM.setLoadingGame(false)");
          // Launcher exits with error if updater.exe is already running. Ignore error.
          // reportError(err2, "run updater.exe");
          return;
        }
        this.windowService.runInBrowser("VM.setLoadingGameOk(true)");
      }
    );
    
    if (this.systemService.areLogsEnabled() && this.authService.getLoginToken() !== "") {
      setTimeout(() => {
        this.findAndMonitorProcess("GTA5");
      }, 20000);
    }
  }

  /**
   * Finds and monitors the game process
   * @param {string} nameExe - Executable name
   */
  findAndMonitorProcess(nameExe) {
    childProcess.exec(`powershell -Command "(Get-Process -Name '${nameExe}' -ErrorAction SilentlyContinue | Select -First 1 -ExpandProperty Id)"`, (_, stdout) => {
      const pid = parseInt(stdout.trim());
      if (!isNaN(pid)) {
        console.log(`[INFO] Found ${nameExe} with PID: ${pid}`);
        this.startMonitorProcess(pid);
      } else {
        this.second = (this.second + 1) % 60; // Reset counter every 60 seconds for debugging only
        console.log(`[INFO] Process not found, waiting ${this.second} seconds...`);
        setTimeout(() => this.findAndMonitorProcess(nameExe), 1000);
      }
    });
  }

  /**
   * Starts monitoring the process
   * @param {number} pid - Process ID
   */
  startMonitorProcess(pid) {
    this.rageProcessPid = pid;
    console.log(`[INFO] Monitoring RAGE PID: ${this.rageProcessPid}`);

    const psScript = `
$targetPid = ${pid}

# Cargar API de Windows (más eficiente para procesos GUI)
$signature = @'
[DllImport("kernel32.dll", SetLastError = true)]
public static extern bool GetExitCodeProcess(IntPtr hProcess, out uint lpExitCode);
[DllImport("kernel32.dll", SetLastError = true)]
public static extern IntPtr OpenProcess(uint dwDesiredAccess, bool bInheritHandle, uint dwProcessId);
[DllImport("kernel32.dll", SetLastError = true)]
public static extern bool CloseHandle(IntPtr hObject);
[DllImport("kernel32.dll", SetLastError = true)]
[return: MarshalAs(UnmanagedType.Bool)]
public static extern bool QueryFullProcessImageName(IntPtr hProcess, int dwFlags, System.Text.StringBuilder lpExeName, ref int lpdwSize);
'@

try {
    Add-Type -MemberDefinition $signature -Name NativeMethods -Namespace Win32 -ErrorAction Stop
} catch {
    Write-Host "ERROR: No se pudo cargar API de Windows"
    exit 1
}

# Constantes
$PROCESS_QUERY_INFORMATION = 0x0400
$PROCESS_VM_READ = 0x0010
$STILL_ACTIVE = 259

# Verificar que el proceso existe inicialmente
try {
    $process = Get-Process -Id $targetPid -ErrorAction Stop
    $processName = $process.ProcessName
    Write-Host "[INFO] Monitoreando proceso: $processName (PID: $targetPid)"
} catch {
    Write-Host "EXIT_CODE:1"
    Write-Host "[ERROR] Proceso con PID $targetPid no encontrado"
    exit 1
}

while ($true) {
    # Abrir handle al proceso con permisos mínimos necesarios
    $hProcess = [Win32.NativeMethods]::OpenProcess($PROCESS_QUERY_INFORMATION, $false, $targetPid)
    
    if ($hProcess -ne [IntPtr]::Zero) {
        $exitCode = 0
        $success = [Win32.NativeMethods]::GetExitCodeProcess($hProcess, [ref]$exitCode)
        [Win32.NativeMethods]::CloseHandle($hProcess)
        
        if (-not $success) {
            # Error al obtener el código de salida
            Write-Host "EXIT_CODE:1"
            Write-Host "[ERROR] No se pudo obtener el código de salida"
            exit 1
        }
        
        if ($exitCode -ne $STILL_ACTIVE) {
            # Proceso terminado con código específico
            Write-Host "EXIT_CODE:$exitCode"
            exit $exitCode
        }
    } else {
        # El proceso ya no existe (terminó sin poder capturar el código)
        Write-Host "EXIT_CODE:1"
        Write-Host "[INFO] El proceso ya no existe"
        exit 1
    }
    
    Start-Sleep -Milliseconds 200
}
    `;

    const ps = childProcess.spawn('powershell', [
      '-NoProfile', 
      '-ExecutionPolicy', 'Bypass',
      '-Command', psScript
    ]);

    let stdout = '';
    let stderr = '';

    ps.stdout.on('data', chunk => { 
      stdout += chunk.toString();
      //console.log('[PS-STDOUT]', chunk.toString().trim());
    });

    ps.stderr.on('data', chunk => { 
      stderr += chunk.toString();
      console.error('[PS-STDERR]', chunk.toString().trim());
    });

    ps.on('error', err => {
      console.error('[ERROR] PowerShell process failed:', err);
      this.handleRageClose(-1, 'powershell-error');
    });

    ps.on('close', (code) => {
      console.log('[INFO] PowerShell exited with code:', code);

      const match = stdout.match(/EXIT_CODE:(\d+)/);
      const rageExitCode = match ? parseInt(match[1]) : 1;
      
      let signal = 'unknown';
      if (rageExitCode === 0) signal = 'normal';
      else if (rageExitCode === 1) signal = 'terminated';
      else if (rageExitCode === 2) signal = 'timeout';
      
      console.log(`[INFO] RAGE process ${pid} terminated. Code: ${rageExitCode}, Signal: ${signal}`);
      this.handleRageClose(rageExitCode, signal);
    });
  }

  /**
   * Handles the RAGEMP process exit
   * @param {number} code - Exit code
   * @param {string} signal - Termination signal
   */
  handleRageClose(code, signal = null) {
    console.log(`RAGEMP process terminated - Code: ${code}, Signal: ${signal}`);
    if (code === -1) {
      console.log('PowerShell process failed');
    } else if (code === 0) {
      console.log('RAGEMP process terminated successfully');
    } else {
      console.log('RAGEMP process terminated with error: ' + code);
      
      // Enviar logs solo si están habilitados
      if (this.systemService.areLogsEnabled() && this.authService.getLoginToken() !== "") {
        this.systemService.sendLogs(code, this.ragempClientDataPath, (status) => {
          this.windowService.runInBrowser("VM.sendingLogsLoader(" + status + ")");
        });
      }
    }
  }

  getRegKeyVersion() {
    const regQueryCmd = 'reg query "HKEY_CURRENT_USER\\SOFTWARE\\RAGE-MP" /v game_v_path';
    childProcess.exec(regQueryCmd, (err, stdout, stderr) => {
      if (err) {
        ValidationUtils.reportError(err, "reg key cmd", this.windowService.getWindow());
        return;
      }
      
      const lines = stdout.split('\n');
      let extractedValue = null;
      
      for (const line of lines) {
          if (line.includes('REG_SZ')) {
            const parts = line.trim().split(/\s{2,}/);
            if (parts.length >= 3) {
                extractedValue = parts[parts.length - 1];
                break;
            }
          }
      }
      const safeValue = JSON.stringify(extractedValue);
      this.windowService.runInBrowser(`VM.saveVersionOldPath(${safeValue})`);
    });
  }

  async updateRegKeyVersion(path) {
    if (!path) {
      this.windowService.runInBrowser("VM.confirmKeyRegister(false)");
      return;
    }

    let regKeyCmd = 'reg add HKEY_CURRENT_USER\\SOFTWARE\\RAGE-MP /v game_v_path /t REG_SZ /d "'+path+'" /f';

    console.log("Setting key version...");
    await new Promise(resolve => setTimeout(resolve, 500));
    childProcess.exec(regKeyCmd, (err, stdout, stderr) => {
      if (err) {
        ValidationUtils.reportError(err, "reg key cmd", this.windowService.getWindow());
        this.windowService.runInBrowser("VM.confirmKeyRegister(false)");
        return;
      }
      this.windowService.runInBrowser("VM.confirmKeyRegister(true)");
    });
      
  }

  /**
   * Gets the server IPs
   * @returns {Object} - Server IPs
   */
  getServerIPs() {
    return this.serverIPs;
  }

  /**
   * Sets the RAGEMP path
   * @param {string} path - Path to RAGEMP
   */
  setRagempPath(path) {
    this.ragempPath = path;
    this.ragempClientDataPath = path + "/clientdata";
  }
}

module.exports = GameService;
