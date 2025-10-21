import Layout from '@/Layouts/Layout.jsx'
import { Head, usePage } from '@inertiajs/react'
import Header from "@/Pages/Messages/Header.jsx";
import Users from "@/Pages/Messages/Users.jsx";
import Search from "@/Pages/Messages/Search.jsx";
import { useEffect, useRef, useState } from "react";
import messageSound from "@/assets/audio/new-notification-3-398649.mp3";
import { useEcho } from "@laravel/echo-react";
import axios from "axios";
import ActiveChat from "@/Pages/Messages/ActiveChat.jsx";

function Index () {
    const { props }                     = usePage ();
    const [ messages, setMessages ]     = useState ( [] );
    const [ users, setUsers ]           = useState ( props.users ?? [] );
    const [ errors, setErrors ]         = useState ( [] );
    const [ message, setMessage ]       = useState ( '' );
    const [ isSending, setIsSending ]   = useState ( false );
    const [ activeChat, setActiveChat ] = useState ( null );
    const messagesEndRef                = useRef ( null );
    const audio                         = new Audio ( messageSound );
    
    useEcho (
        `chat.${ props?.auth?.user?.id }`,
        "MessageSent",
        ( e ) => {
            audio.play ();
            setMessages ( ( prev ) => [ ...prev, e.message ] );
            updateUsersList ( e.message, false );
        },
    );
    
    const updateUsersList = ( latestMessage, isSender = false ) => {
        setUsers ( prevUsers => {
            const userIdToUpdate = isSender
                ? activeChat.id
                : latestMessage.sender_id;
            
            const otherUsers  = prevUsers.filter ( u => u.id !== userIdToUpdate );
            const updatedUser = prevUsers.find ( u => u.id === userIdToUpdate );
            
            if ( !updatedUser ) return prevUsers;
            
            updatedUser.last_message      = latestMessage.message;
            updatedUser.last_message_time = latestMessage.created_at;
            
            return [ updatedUser, ...otherUsers ];
        } );
    };
    
    const scrollToBottom = () => {
        messagesEndRef.current?.scrollIntoView ( { behavior: "smooth" } )
    }
    
    function sendMessage ( e ) {
        e.preventDefault ();
        setIsSending ( true );
        axios
            .post ( `/messages/${ activeChat?.id }/send`, {
                message: message,
            } )
            .then ( function ( response ) {
                setMessages ( ( prev ) => [ ...prev, response.data.message ] );
                setIsSending ( false );
                setMessage ( '' );
                updateUsersList ( response.data.message, true )
            } )
            .catch ( function ( error ) {
                setErrors ( error?.response?.data );
                setIsSending ( false );
            } );
    }
    
    useEffect ( () => {
        scrollToBottom ()
    }, [ messages ] )
    
    useEffect ( () => {
        if ( activeChat?.id ) {
            setMessages ( [] );
            axios
                .get ( `/messages/${ activeChat?.id }/fetch` )
                .then ( function ( response ) {
                    setMessages ( response.data );
                } )
                .catch ( function ( error ) {
                    setErrors ( error?.response?.data );
                } );
        }
    }, [ activeChat?.id ] )
    
    return (
        <>
            <Head title="Create Account" />
            <div className="container-fluid">
                <div className="row">
                    <div className="col-md-3 border-end bg-white">
                        <div className="vh-100 px-2 pb-4">
                            <Header />
                            <Search />
                            <Users users={ users } activeChat={ activeChat } setActiveChat={ setActiveChat } />
                        </div>
                    </div>
                    <div className="col-md-9 bg-white">
                        {
                            activeChat &&
                            <ActiveChat
                                messages={ messages }
                                messagesEndRef={ messagesEndRef }
                                activeChat={ activeChat }
                                sendMessage={ sendMessage }
                                message={ message }
                                isSending={ isSending }
                                errors={ errors }
                                setMessage={ setMessage }
                            />
                        }
                    </div>
                </div>
            </div>
        </>
    )
}

Index.layout = page => <Layout children={ page } />

export default Index
