/**
 * @format
 */
import 'react-native-gesture-handler';

import './src/constants/globals';

import {AppRegistry, LogBox} from 'react-native';
import App from './App';
import {name as appName} from './app.json';
LogBox.ignoreAllLogs(true);

AppRegistry.registerComponent(appName, () => App);
