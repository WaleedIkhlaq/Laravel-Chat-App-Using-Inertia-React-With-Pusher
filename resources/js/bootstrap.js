import axios from 'axios';
import { configureEcho } from "@laravel/echo-react";

window.axios                                               = axios;
window.axios.defaults.headers.common[ 'X-Requested-With' ] = 'XMLHttpRequest';

configureEcho ( {
                    broadcaster : "pusher",
                    key         : import.meta.env.VITE_PUSHER_APP_KEY,
                    cluster     : import.meta.env.VITE_PUSHER_APP_CLUSTER,
                    forceTLS    : true,
                } );
