 
/* The UI can also be run locally, but you have to set the IP of your device accordingly.
 * And you also might have to disable CORS in your webbrowser!
 * Eg using https://chromewebstore.google.com/detail/allow-cors-access-control/lhobafahddgcelffkeicbaginigeejlf?utm_source=ext_app_menu on chrome
 * Keep empty to disable using it. Enabling it will break access through a forwared port, see 
 * https://github.com/jomjol/AI-on-the-edge-device/issues/2681 */
var domainname_for_testing = "";
//var domainname_for_testing = "192.168.1.151";


/* Returns the domainname with prepended protocol.
Eg. http://watermeter.fritz.box or http://192.168.1.5 */
function getDomainname(){
    var host = window.location.hostname;
    if (domainname_for_testing != "") {
        console.log("Using pre-defined domainname for testing: " + domainname_for_testing);
        domainname = "http://" + domainname_for_testing
    }
    else
    {
        domainname = window.location.protocol + "//" + host;
        if (window.location.port != "") {
            domainname = domainname + ":" + window.location.port;
        }
    }

    return domainname;
}

function UpdatePage(_dosession = true){
    var zw = location.href;
    zw = zw.substr(0, zw.indexOf("?"));
    if (_dosession) {
        window.location = zw + '?session=' + Math.floor((Math.random() * 1000000) + 1); 
    }
    else {
        window.location = zw; 
    }
}

        
function LoadHostname() {
    _domainname = getDomainname(); 


    var xhttp = new XMLHttpRequest();
    xhttp.addEventListener('load', function(event) {
        if (xhttp.status >= 200 && xhttp.status < 300) {
            hostname = xhttp.responseText;
                document.title = hostname + " – Mérőóra-leolvasó";
                document.getElementById("id_title").textContent = hostname;
        } 
        else {
                console.warn(xhttp.statusText, xhttp.responseText);
        }
    });

//     var xhttp = new XMLHttpRequest();
    try {
            url = _domainname + '/info?type=Hostname';     
            xhttp.open("GET", url, true);
            xhttp.send();

    }
    catch (error)
    {
//               alert("Loading Hostname failed");
    }
}


var fwVersion = "";
var webUiVersion = "";

function LoadFwVersion() {
    _domainname = getDomainname(); 

    var xhttp = new XMLHttpRequest();
    xhttp.addEventListener('load', function(event) {
        if (xhttp.status >= 200 && xhttp.status < 300) {
            fwVersion = xhttp.responseText;
            document.getElementById("Version").innerHTML  = fwVersion;
            console.log(fwVersion);
            compareVersions();
        } 
        else {
            console.warn(xhttp.statusText, xhttp.responseText);
            fwVersion = "NaN";
        }
    });

    try {
        url = _domainname + '/info?type=FirmwareVersion';     
        xhttp.open("GET", url, true);
        xhttp.send();
    }
    catch (error) {
        fwVersion = "NaN";
    }
}

function LoadWebUiVersion() {
    _domainname = getDomainname(); 

    var xhttp = new XMLHttpRequest();
    xhttp.addEventListener('load', function(event) {
        if (xhttp.status >= 200 && xhttp.status < 300) {
            webUiVersion = xhttp.responseText;
            console.log("Web UI Version: " + webUiVersion);
            compareVersions();
        } 
        else {
            console.warn(xhttp.statusText, xhttp.responseText);
            webUiVersion = "NaN";
        }
    });

    try {
        url = _domainname + '/info?type=HTMLVersion';     
        console.log("url");
        xhttp.open("GET", url, true);
        xhttp.send();
    }
    catch (error) {
        webUiVersion = "NaN";
    }
}


function compareVersions() {
    if (fwVersion == "" || webUiVersion == "") {
        return;
    }

    arr = fwVersion.split(" ");
    fWGitHash = arr[arr.length - 1].substring(0, 7);
    arr = webUiVersion.split(" ");
    webUiHash = arr[arr.length - 1].substring(0, 7);
    console.log("FW Hash: " + fWGitHash + ", Web UI Hash: " + webUiHash);
    
    if (fWGitHash != webUiHash) {
        firework.launch("A webes felület verziója (" + webUiHash +
            ") eltér a firmware verziójától (" +
            fWGitHash + ")! Érdemes azonos verziót használni.", 'warning', 30000);
    }
}


/* Hungarian texts for firmware status and error strings (the firmware keeps them in English for MQTT/API users) */
var huStatusMap = [
    ["Flow task not yet created", "A leolvasó folyamat még nem indult el"],
    ["Initialization (delayed)", "Indulás (késleltetve)"],
    ["Initialization", "Indulás"],
    ["Flow finished", "Kör befejezve"],
    ["Take Image", "Kép készítése"],
    ["Aligning", "Igazítás"],
    ["Digitization of ROIs", "Felismerés"],
    ["Post-Processing", "Utófeldolgozás"],
    ["Sending MQTT", "MQTT küldés"],
    ["Sending InfluxDBv2", "InfluxDBv2 küldés"],
    ["Sending InfluxDB", "InfluxDB küldés"],
    ["Sending Webhook", "Webhook küldés"]
];

function huStatus(text) {
    for (var i = 0; i < huStatusMap.length; i++) {
        if (text.indexOf(huStatusMap[i][0]) == 0) {
            return huStatusMap[i][1] + text.substring(huStatusMap[i][0].length);
        }
    }
    return text;
}

function huError(text) {
    if (text == "" || text == "no error") {
        return "";
    }
    return text.trim()
        .replace(/ - Read: +- /g, " - ")         // empty "Read:" field
        .replace(/Neg\. Rate/g, "Negatív változás")
        .replace(/Rate too high/g, "Túl nagy változás")
        .replace(/ - Read:/g, ", leolvasva:")
        .replace(/ - Raw:/g, ", nyers:")
        .replace(/ - Pre:/g, ", előző:")
        .replace(/ - Rate:/g, ", változás:")
        .replace(/ +- /g, ", ");
}

function escapeHtml(text) {
    return String(text).replace(/[&<>"']/g, function (c) {
        return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
}
