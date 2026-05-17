const i18n = new VueI18n({
    locale: 'es',
    messages,
})

const ATTEMPTS_NOTIFICATION_SYSTEM = "attemptsNotificationSystem";
const VERSION_PATH = "versionPath";

Vue.use(Colorize);

let VM = new Vue({
    el: "#app",
    i18n,
    data: {
        tab: 0,
        loadingGame: false,
        loadingGameOk: false,
        updating: false,
        updatingProgress: 0,
        servers: [  
            {
                serverID: "hub2",
                name: "Andromeda",
                playerCount: 0,
                playerMax: 2500,
                api: "https://gtahub.gg/jc2",
                apiServer: "https://api-prod2.gtahub.gg/experience-multiplier",
                background: "https://cdn.gtahub.gg/launcher/andromeda.webp?v=2",
                experience: 1,
                lang: "es"
            },
            {
                serverID: "hub1",
                name: "Orion",
                playerCount: 0,
                playerMax: 2500,
                api: "https://gtahub.gg/jc",
                apiServer: "https://api-prod.gtahub.gg/experience-multiplier",
                background: "https://cdn.gtahub.gg/launcher/orion.webp?v=2",
                experience: 1,
                lang: "es"
            },
            {
                serverID: "hub3",
                name: "Pegasus",
                playerCount: 0,
                playerMax: 2500,
                api: "https://gtahub.gg/jc3",
                apiServer: "https://api-prod3.gtahub.gg/experience-multiplier",
                background: "https://cdn.gtahub.gg/launcher/pegasus.webp?v=2",
                experience: 1,
                lang: "en"
            }
        ],
        dev: false,
        serverDev: {
            serverID: "dev",
            name: "Dev",
            playerCount: 0,
            playerMax: 2500,
            api: "https://gtahub.gg/jc3",
            apiServer: "https://api-prod3.gtahub.gg/experience-multiplier",
            background: "https://cdn.gtahub.gg/launcher/pegasus.webp",
            experience: 1,
            lang: "en"
        },
        tabs: [{
                name: "home",
                iframeURL: "homeURL",
                isLink: false,
                icon: "icon-home"
            },
            {
                name: "events",
                iframeURL: "eventsURL",
                isLink: false,
                icon: "icon-events"
            },
            {
                name: "faq",
                iframeURL: "faqURL",
                isLink: false,
                icon: "icon-faq"
            },
            {
                name: "news",
                iframeURL: "newsURL",
                iframeURLShort: "newsURLShort",
                isLink: false,
                icon: "icon-news"
            }
        ],
        totalPlayers: 0,
        timestampUpdateInterval: null,
        playersConnected: "",
        order: [],
        orderComplete: false,
        orderCompleteList: false,

        noGame: false,
        checkGame: true,

        options: false,
        showExpHover: [false, false, false],
        showDev: false,

        error: false,
        errorInfo: "",

        isIframeLoaded: true,
        showIframe: true,
        iframeKey: 0,
        loadingScreenServerName: "",

        sendingLogs: false,

        loginScreenView: false,
        loginUrl: "",
        loginLoad: true,
        loginFrame: false,
        loginAnimationData: null,
        loginComplete: false,
        playerView: false,
        playerData: {},
        dataNotifications: [],
        dataPhoneMessages: [],
        dataStats: [],
        loadingPerfil: false,

        supportScreenView: false,
        supportLoad: true,
        supportFrame: false,

        screenResizeTimer: false,
        screenMax: false,

        loadingPerfilNotifications: true,
        loadingPerfilPhone: true,
        loadingPerfilStats: true,

        phoneOpen: false,
        notificationFull: {},
        notificationStrip: {},
        bigNotificationView: false,

        glowActive: false,

        optionsConfig: false,
        systemNotificationView: false,
        systemStepsView: false,
        systemConfigVersionView: false,
        systemConfirmationView: false,
        systemConfirmationLoading: false,
        systemConfirmationMessage: "",
        pathSelected: false,
        versionSelected: false,
        versionPath: "",
        noShowAgain: false,
        
    },
    created() {
        // this.checkLang();
    },
    mounted () {
        this.getExpMulti();
        this.loadAnimation();

        setTimeout(()=>{
            window.launcherAPI.initCheckGame();
        }, 2000);

        setTimeout(()=>{
            this.activeGlow();
        }, 1000);

        this.$nextTick(()=>{
            setTimeout(()=>{
                this.verifyVersionPath();
            }, 100);
        });
    },
    destroyed () {
        clearInterval(this.timestampUpdateInterval);
    },
    computed: {
        playerServer() {
            if (this.dev) {
                return this.serverDev
            }
            if (Object.keys(this.playerData).length == 0) {
                return null;
            }

            return this.servers.find(server => server.serverID == this.playerData.serverId);
        },
        userSum() {
            return this.servers.reduce((sum, server) => sum + server.playerCount, 0);
        }
    },
    methods: {
        menuSelect(index) {
            if (index == 4) {
                if (!this.loginComplete) {
                    this.loginScreen();
                }
                else {
                    // this.loadPerfil("phone-messages");
                    this.loadingPerfil = true;
                    this.playerView = true;
                    this.tab = 4;
                }
            }
            else {
                this.tab = index;
                this.playerView = false;
                this.reloadIframe();
                this.isIframeLoaded = true;

                this.orderComplete = false;
                setTimeout(()=>{
                    this.orderComplete = true;
                }, 10);
                this.options = false;
            }
        },
        updatePlayers() {
            let vueRef = this;
            vueRef.updateAllPlayerCount();
            this.timestampUpdateInterval = setInterval(function() { 
                vueRef.updateAllPlayerCount();
            }.bind(this), 60000);
        },
        updateAllPlayerCount() {
            for (let server of this.servers) {
                this.updatePlayerCount(server);
            }
            this.updatePlayersTotal();
        },
        updatePlayerCount(server) {
            fetch(server.api)
                .then(response => {
                    if (!response.ok) {
                        throw new Error(`HTTP error status: ${response.status}`);
                    }
                    return response.json();
                })
                .then(data => {
                    if (data) {
                    if (!data.hasOwnProperty("error")) {
                        server.playerCount = parseInt(data.playersConnected);
                    } else {
                        console.error("Can't get connected players.");
                        console.error(data.error);
                        this.error = true;
                        this.errorInfo = data.error.message;
                        this.removeAlertError();
                    }
                    } else {
                        console.error("No data.");
                        this.error = true;
                        this.errorInfo = "No data";
                        this.removeAlertError();
                    }
                })
                .catch(error => {
                    console.error("Can't get connected players data (2):");
                    this.error = true;
                    this.errorInfo = error.message;
                    this.removeAlertError();
                });
        },
        updatePlayersTotal() {
            fetch('https://gtahub.gg/jcTotal')
                .then(response => {
                    if (!response.ok) {
                        throw new Error('Network response was not ok');
                    }
                    return response.json();
                })
                .then(data => {
                    this.totalPlayers = data.playersConnected;
                })
                .catch(error => {
                    console.error('Error fetching data:', error);
                    this.error = true;
                    this.errorInfo = error.message;
                    this.removeAlertError();
                });
        },
        onClickPlay(serverID) {
            this.loadingScreenServerName = this.servers.find(server => server.serverID === serverID).name;
            window.launcherAPI.play(serverID);
        },
        onClickClose() {
            window.launcherAPI.close();
        },
        onClickMinimize() {
            window.launcherAPI.minimize();
        },
        openLink(url) {
            window.launcherAPI.openLink(url);
        },
        openSupport(url) {
            window.launcherAPI.openSupport(url);
        },
        openLinkFrame(_link) {
            if (this.tab == 0) {
                this.openLink(_link)
            }
        },
        setLoadingGame(set) {
            this.loadingGame = set;
        },
        setLoadingGameOk(set) {
            this.loadingGameOk = set;
        },
        checkLang(_lang){
            //set language if not stored in localstorage, take lang from user settings
            let _langLocal = localStorage.getItem('lang');
            if (_langLocal == null || _langLocal == undefined) {
                _langLocal = (_lang == 'en' || _lang == 'es' ? _lang : 'en');
            }
            this.setLang(_langLocal, false);
        },
        setLang(_lang, _checkUpdate){

            if (_checkUpdate){
                if (this.$i18n.locale == _lang){
                    return;
                }
            }

            this.$i18n.locale = String(_lang);
            localStorage.setItem('lang', String(_lang));
            
            if (_lang == "es"){
                this.order = ["es", "en"]
            }
            if (_lang == "en"){
                this.order = ["en", "es"]
            }
            this.langImg = this.$i18n.t('iconImg');
            this.servers.sort( ( a, b ) => this.order.indexOf( a.lang ) - this.order.indexOf( b.lang ) );

            for (let k of this.servers){
                k.playerCount = 0;
            }
            this.updatePlayers();

            this.orderComplete = false;
            this.orderCompleteList = false;
            setTimeout(()=>{
                this.orderComplete = true;
            }, 10);
            this.options = false;
            
            this.reloadIframe();
        },
        getNameTab(_name){
            let stringQuerty = 'tabs.' + _name;
            return this.$i18n.t(stringQuerty);
        },
        getNameTabUrl(_urlName){
            let stringQuerty = 'tabs.' + _urlName;
            return this.$i18n.t(stringQuerty);
        },
        langListVerify() {
            setTimeout(()=>{
                if (!this.langListEnter){
                    this.langList = false;
                }
            },10);
        },
        showComingHelp() {
            this.comingHelp = true;
            setTimeout(()=>{
                this.comingHelp = false;
            }, 2000);
        },
        getTextExperience(_exp, _lang) {
            let text = this.$i18n. t('experience', _lang);
            return text.replace("~~", String(_exp));
        },
        onClickCloseNoGame() {
            this.noGame = false;
        },
        onClickCloseLoadingScreen() {
            this.loadingGame = false;
            this.loadingGameOk = false;
        },
        checkNoGame(_status) {
            this.checkGame = false;
            let showNoGame = false;
            
            if (_status){   //_status == true , el game no se detecto como instalado
                if (!localStorage.getItem('noGameQuestion')){
                    localStorage.setItem('noGameQuestion', true);
                    showNoGame = true;
                }
                else{
                    if (localStorage.getItem('noGameQuestion')){
                        showNoGame = false;
                    }
                }
            }

            this.noGame = showNoGame;
        },
        isOptions() {
            if (this.options){
                return;
            }

            this.options = false;
        },
        getIconHref(iconName) {
            return `#${iconName}`;
        },
        getExpText(exp) {
            let text = this.$t('exp');
            return text.replace("#n", exp);
        },
        getBackgroundCard(background) {
            return `radial-gradient(circle, rgb(84 84 84 / 64%) 0%, rgba(0, 0, 0, .64) 100%), url(${background})`;
        },
        removeAlertError() {
            setTimeout(()=> {
                this.error = false;
            },10000);
        },
        errorUpdate() {
            this.error = true;
            this.errorInfo = "Update error";
            this.removeAlertError();
        },
        getTitleWidget() {
            let index = `embed[${this.tab}]`
            return this.$t(index);
        },
        getExpMulti() {
            for (let server of this.servers) {
                fetch(server.apiServer)
                .then(response => {
                    if (!response.ok) {
                        throw new Error(`HTTP error status: ${response.status}`);
                    }
                    return response.json();
                })
                .then(data => {
                    if (data) {
                        server.experience = data.value;
                    }
                })
                .catch(error => {
                    console.error("Can't get exp data");
                });
            }
        },
        onIframeLoad() {
            this.isIframeLoaded = false;
        },
        reloadIframe() {
            this.showIframe = false;
            this.iframeKey += 1;
            this.$nextTick(() => {
                this.showIframe = true;
            });
        },
        sendingLogsLoader(status) {
            this.sendingLogs = status;
        },
        loginScreen() {
            window.launcherAPI.loginScreen();
            this.loginLoad = true;
        },
        loginScreenViewSet(url) {
            if (url && url !== "") {
                if (!this.isValidLoginUrl(url)) {
                    console.error('URL de login inválida:', url);
                    this.loginError('Invalid login URL');
                    return;
                }
                
                this.loginFrame = true;
                this.loginUrl = url;
                this.$nextTick(() => {
                    this.loginScreenView = true;
                });
            }
            else {
                this.loginFrame = false;
                this.loginUrl = "";
                this.showAnimation();
            }
        },
        isValidLoginUrl(url) {
            try {
                const parsedUrl = new URL(url);
                
                if (parsedUrl.protocol !== 'https:') {
                    return false;
                }
                
                const allowedDomains = ['login.gtahub.gg', 'login-dev.gtahub.gg'];
                if (!allowedDomains.includes(parsedUrl.hostname)) {
                    return false;
                }
                
                const hasRedirect = parsedUrl.searchParams.has('redirect');
                if (!hasRedirect) {
                    return false;
                }
                
                const redirectUrl = parsedUrl.searchParams.get('redirect');
                if (!redirectUrl || !redirectUrl.startsWith('launcher')) {
                    return false;
                }
                
                return true;
                
            } catch (error) {
                console.error('Error validando URL de login:', error);
                return false;
            }
        },
        loginError(error) {
            this.loginScreenView = false;
            this.loginUrl = "";
            this.error = true;
            this.errorInfo = "Login error: " + error;
            this.removeAlertError();
        },
        async loadAnimation() {
            try {   
                const response = await fetch('./img/animations/check.json');
                this.loginAnimationData = await response.json();
            } catch (error) {
              console.error('Error cargando animación:', error);
            }
        },
        showAnimation() {
            this.$nextTick(() => {
                if (this.loginAnimationData) {
                    lottie.loadAnimation({
                        container: document.getElementById('lottie-container'),
                        renderer: 'svg',
                        loop: true,
                        autoplay: true,
                        animationData: this.loginAnimationData
                    });
                }
                setTimeout(() => {
                    this.loginScreenView = false;
                }, 2000);
            });
        },
        loginScreenDone(playerData) {
            this.playerData = playerData;
            this.playerData.name = this.playerData.name.replace("_", " ");
            this.loginFrame = false;
            this.loginUrl = "";
            this.showAnimation();
            this.loginComplete = true;
            this.menuSelect(4);

            this.loadPerfil('notifications');
            this.loadPerfil('phone-messages');
            this.loadPerfil('stats');
        },
        loginFrameLoaded() {
            this.loginLoad = false;
        },
        loadPerfil(_type) {
            this.loadingPerfil = true;
            window.launcherAPI.loadPerfil(this.playerData.name, _type, this.playerData.serverId);
            this.playerView = true;
            this.tab = 4;
        },
        supportScreen(url) {
            window.launcherAPI.supportScreen(url);
            this.supportLoad = true;
        },
        supportScreenViewSet(url) {
            if (url && url !== "") {
                if (!this.isValidSupportUrl(url)) {
                    console.error('Invalid support URL:', url);
                    this.supportError('Invalid support URL');
                    return;
                }
                
                this.supportFrame = true;
                this.supportUrl = url;
                this.$nextTick(() => {
                    this.supportScreenView = true;
                });
            }
            else {
                this.supportFrame = false;
                this.supportUrl = "";
            }
        },
        supportError(error) {
            this.supportScreenView = false;
            this.supportUrl = "";
            this.error = true;
            this.errorInfo = "Support error: " + error;
            this.removeAlertError();
        },
        supportScreenViewClose() {
            this.supportScreenView = false;
            window.launcherAPI.screenResize(false);
        },
        isValidSupportUrl(url) {
            try {
                const parsedUrl = new URL(url);
                
                if (parsedUrl.protocol !== 'https:') {
                    return false;
                }
                
                return true;
                
            } catch (error) {
                console.error('Error validating login URL:', error);
                return false;
            }
        },
        screenResize() {
            if (this.screenResizeTimer) return;
            this.screenResizeTimer = true;
            
            setTimeout(() => {
                this.screenMax = !this.screenMax;
                window.launcherAPI.screenResize(this.screenMax);
            }, 100);

            setTimeout(() => {
                this.screenResizeTimer = false;
            }, 300);
        },

        setDataNotifications(notis) {
            this.dataNotifications = notis.notifications.reverse();
            this.loadingPerfilNotifications = false;
        },
        setDataPhoneMessages(messages) {
            this.dataPhoneMessages = messages.latestMessages;
            this.loadingPerfilPhone = false;
        },
        setDataStats(stats) {
            this.dataStats = stats.stats;
            this.loadingPerfilStats = false;
        },
        cleanColorize(text) {
            if (!text) return '';
            return text.replace(/~[^~]*~/g, '');
        },
        extractTimeAMPM(dateString) {
            if (!dateString) return '';
            const timePart = dateString. split('T')[1];
            const [hoursStr, minutesStr] = timePart. split(':');
            let hours = parseInt(hoursStr);
            const minutes = minutesStr. padStart(2, '0');
            const ampm = hours >= 12 ? 'p.m.' : 'a.m.';
            hours = hours % 12;
            hours = hours ? hours : 12;
            hours = hours.toString(). padStart(2, '0'); 
            return `${hours}:${minutes} ${ampm}`;
        },
        formatDateServer(dateString) {
            if (!dateString) return '';
            const parts = dateString. split('T');
            const [year, month, day] = parts[0]. split('-');
            const hourMinutes = parts[1]. substring(0, 5);
            
            if (this.$i18n.locale == 'es') {
                return `${day}/${month}/${year} ${hourMinutes}`;
            }
            else {
                return `${month}/${day}/${year} ${hourMinutes}`;
            }
        },
        decodeUnicodeToEmojis(text) {
            if (!text) return text;
            return text.replace(/\\u([\dA-Fa-f]{4})|\\u\{([\dA-Fa-f]+)\}/gi, (_, hex1, hex2) => {
                const hex = hex1 || hex2;
                const codePoint = parseInt(hex, 16);
                
                if (codePoint >= 0xD800 && codePoint <= 0xDBFF) {
                    const nextMatch = text.substr(_.length + 6).match(/^\\u([\dA-Fa-f]{4})/);
                    if (nextMatch) {
                        const nextCode = parseInt(nextMatch[1], 16);
                        if (nextCode >= 0xDC00 && nextCode <= 0xDFFF) {
                            const fullCode = (codePoint - 0xD800) * 0x400 + (nextCode - 0xDC00) + 0x10000;
                            return String.fromCodePoint(fullCode);
                        }
                    }
                }
                
                return String.fromCodePoint(codePoint);
            });
        }, 
        setNotifications(notifications) {
            if (notifications[0].notification) {
                this.notificationFull = notifications[0].notification;
                for (let k in this.notificationFull) {
                    this.notificationFull[k] = this.decodeUnicodeToEmojis(this.notificationFull[k]);
                }
                this.setNotificationFull();
            }
            if (notifications[1].strip) {
                for (let k in this.notificationStrip) {
                    this.notificationStrip[k] = this.decodeUnicodeToEmojis(this.notificationStrip[k]);
                }
                this.notificationStrip = notifications[1].strip;
            }
        },
        setNotificationFull() {
            if (this.notificationFull &&Object.keys(this.notificationFull).length > 0) {
                if (this.getLocalValue('notificationFull') == this.notificationFull.id) return;

                this.setLocalValue('notificationFull', this.notificationFull.id);
                this.bigNotificationView = true;
            }
        },
        setNotificationStrip() {
            if (this.notificationStrip &&Object.keys(this.notificationStrip).length > 0) {
                if (this.getLocalValue('notificationStrip') == this.notificationStrip.id) return;
                
                this.setLocalValue('notificationStrip', this.notificationStrip.id);
            }
        },
        getLocalValue(key) {
            try {
                const item = localStorage.getItem(key);
                if (item === null) {
                    return null;
                }
                
                try {
                    return JSON.parse(item);
                } catch {
                    return item;
                }
            } catch (error) {
                console.error(`Error getting ${key} from localStorage:`, error);
                return false;
            }
        },
        setLocalValue(key, value) {
            try {
                const stringValue = typeof value === 'string' ? value : JSON.stringify(value);
                localStorage.setItem(key, stringValue);
                return true;
            } catch (error) {
                console.error(`Error saving ${key} in localStorage:`, error);
                return false;
            }
        },
        onClickLogout() {
            window.launcherAPI.onClickLogout();
            this.tab = 0;
            this.playerData = {};
            this.loginComplete = false;
            this.playerView = false;
        },
        activeGlow() {
            this.glowActive = true;
            setTimeout(()=>{
                this.glowActive = false;
                if (this.tab != 4){
                    setTimeout(()=>{
                        this.activeGlow();
                    }, 5000);
                }
            }, 6000);
        },

        closeNotificationConfig() {
            this.systemNotificationView = false;
            if (this.noShowAgain) {
                this.setLocalValue(ATTEMPTS_NOTIFICATION_SYSTEM, 10);
            }
        },
        verifyVersionPath() {
            window.launcherAPI.getVersionPath();

            setTimeout(()=>{
                let versionPath = this.getLocalValue(VERSION_PATH);
                let attempts = this.getLocalValue(ATTEMPTS_NOTIFICATION_SYSTEM);
                const regex = /\bgrand theft auto v enhanced\b/i;

                if (versionPath != null) {
                    if (regex.test(versionPath.toLowerCase())) {
                        this.setLocalValue(ATTEMPTS_NOTIFICATION_SYSTEM, 10);
                        return;
                    }else if (attempts != null && attempts >= 3) {
                        return;
                    }
                }
                
                if (attempts == null) {
                    attempts = 0;
                    this.setLocalValue(ATTEMPTS_NOTIFICATION_SYSTEM, attempts);
                }
                if (attempts < 3) {
                    attempts++;
                    this.setLocalValue(ATTEMPTS_NOTIFICATION_SYSTEM, attempts);
                    this.systemNotificationView = true;
                }
                
            }, 500);
        },
        showConfigSteps() {
            this.systemNotificationView = false;
            this.systemConfigVersionView = true;
            this.systemStepsView = true;
            this.systemConfirmationView = false;
            this.systemConfirmationLoading = false;
            this.systemConfirmationMessage = "";
            this.pathSelected = false;
            this.versionSelected = false;
            this.versionPath = "";
        },
        async openDirectoryDialog() {
            const path = await window.launcherAPI.openDirectoryDialog();
            
            if (path) {
                this.pathSelected = true;
                this.versionPath = path
            } else {
                this.pathSelected = false;
            }
        },
        applyKeyRegister() {
            this.systemConfigVersionView = false;
            this.systemConfirmationView = true;
            this.systemConfirmationLoading = true;
            window.launcherAPI.updateRegKeyVersion(this.versionPath);
        },
        confirmKeyRegister(status) {
            this.systemConfirmationLoading = false;
            if (status) {
                this.systemConfirmationMessage = this.$t("system.confirmation.message");
                this.setLocalValue(ATTEMPTS_NOTIFICATION_SYSTEM, 10);
            } else {
                this.systemConfirmationMessage = this.$t("system.confirmation.error");
            }
        },
        saveVersionOldPath(path) {
            this.setLocalValue(VERSION_PATH, path);
        }
    }
});