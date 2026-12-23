/* global importScripts, firebase */
importScripts('https://www.gstatic.com/firebasejs/12.19.0/firebase-app-compat.js')
importScripts('https://www.gstatic.com/firebasejs/12.19.0/firebase-messaging-compat.js')

// The page registers this worker as /firebase-messaging-sw.js?config=<url-encoded JSON web config>.
firebase.initializeApp(JSON.parse(new URL(self.location).searchParams.get('config')))

// This call is all it takes: the SDK shows the hub's notifications itself and opens their link on click.
// An onBackgroundMessage handler that also calls showNotification would show every message twice.
firebase.messaging()
