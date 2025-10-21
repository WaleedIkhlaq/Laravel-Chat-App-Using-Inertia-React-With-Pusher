import { Head } from "@inertiajs/react";
import Logo from '../assets/images/logo.svg';
import Favicon from '../assets/images/favicon.jpeg';

export default function Layout ( { children } ) {
    return (
        <>
            <Head>
                <meta name="description"
                      content="Connect instantly with friends or colleagues using our secure, real time private chat app. Send messages, see typing indicators, and track online presence effortlessly." />
                <meta name="keywords"
                      content="real time chat, private messaging, Laravel chat app, React chat, Pusher chat, instant messaging, online presence, typing indicators, secure chat, multi user chat, group chat, private conversation, instant notifications" />
                <link rel="icon" type="image/png" href={ Favicon } />
                
                <meta property="og:title" content="Real Time Private Chat App" />
                <meta property="og:description"
                      content="A secure and reliable private chat application built with Laravel and React. Send messages instantly, track who's online, and see typing indicators in real time." />
                <meta property="og:image" content={ Logo } />
                <meta property="og:url" content="https://www.yourchatapp.com" />
                <meta property="og:type" content="website" />
                
                <meta name="twitter:card" content="summary_large_image" />
                <meta name="twitter:title" content="Real Time Private Chat App" />
                <meta name="twitter:description"
                      content="Instant messaging made easy. Connect with friends and colleagues securely using our real time chat platform built with Laravel, React, and Pusher." />
                <meta name="twitter:image" content={ Logo } />
            
            </Head>
            { children }
        </>
    )
}
