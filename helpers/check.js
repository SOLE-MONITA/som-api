/**
 * Som API RESTful
 * Copyright (C) 2015-2020 Som, Inc. All rights reserved.
 * Som.com
 *
 * This program is a free software; you can redistribute it
 * and/or modify it under the terms of the GNU General Public
 * License (version 2) as published by the FSF - Free Software
 * Foundation.
 */

exports.configuration_file = function() {
    var config_fields = ['ossec_path', 'host', 'port', 'https', 'basic_auth', 'BehindProxyServer', 'logs', 'cors', 'cache_enabled', 'cache_debug', 'cache_time', 'log_path'];

    for (i = 0; i < config_fields.length; i++) {

        // Exist
        if (!(config_fields[i] in config)){
            console.log("Configuration error: Element '" + config_fields[i] + "' not found. Exiting.");
            return -1;
        }

        if (config_fields[i] != "python"){
            // String
            if (typeof config[config_fields[i]] !== "string") {
                console.log("Configuration error: Element '" + config_fields[i] + "' must be an string. Exiting.");
                return -1;
            }
            // Empty
            if (!config[config_fields[i]].trim()){
                console.log("Configuration error: Element '" + config_fields[i] + "' is empty. Exiting.");
                return -1;
            }
        }
    }

    return 0;
}


// Check Som version
exports.som = function(my_logger) {
    try {
        var fs = require("fs");
        var som_version_mayor = 0;
        var version_regex = new RegExp('VERSION="v(.+)"');
        var som_version = "v0";

        fs.readFileSync('/etc/ossec-init.conf').toString().split('\n').forEach(function (line) {
            var match = line.match(version_regex);
            if (match) {
                som_version = match[1]
                som_version_mayor = parseInt(som_version[0]);
                return;
            }
        });

        // Som 2.0 or newer required
        if (som_version_mayor < 2) {
            if (som_version_mayor == 0)
                var msg = "not";
            else
                var msg = som_version;

            var f_msg = "ERROR: Som manager v" + msg + " found. It is required Som manager v2.0.0 or newer. Exiting.";
            console.log(f_msg);
            my_logger.log(f_msg);
            return -1;
        }

        // Som major.minor == API major.minor
        var som_api_mm = info_package.version.substring(0, 3)
        if ( som_version.substring(0, 3) != som_api_mm ){
            var f_msg = "ERROR: Som manager v" + som_version + " found. Som manager v" + som_api_mm + ".x expected. Exiting.";
            console.log(f_msg);
            my_logger.log(f_msg);
            return -1;
        }
    } catch (e) {
        var f_msg = "WARNING: The installed version of Som manager could not be determined. It is required Som Manager 2.0 or newer.";
        console.log(f_msg);
        my_logger.log(f_msg);
    }

    return 0;
}
