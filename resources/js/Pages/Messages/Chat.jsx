import Layout from '@/Layouts/Layout.jsx'
import { Head, usePage } from '@inertiajs/react'
import Header from "@/Pages/Messages/Header.jsx";
import Users from "@/Pages/Messages/Users.jsx";
import Message from "@/Pages/Messages/Message.jsx";
import Search from "@/Pages/Messages/Search.jsx";
import MessageSendForm from "@/Pages/Messages/MessageSendForm.jsx";
import { useEffect, useRef, useState } from "react";
import axios from "axios";
import DefaultImage from '../../assets/images/default-profile-picture-grey-male-icon.webp';
import { GoDotFill } from "react-icons/go";
import { useEcho } from "@laravel/echo-react";
import messageSound from '../../assets/audio/new-notification-3-398649.mp3';

function Chat () {
    const { props }                   = usePage ();
    const [ messages, setMessages ]   = useState ( props.messages ?? [] );
    const [ users, setUsers ]         = useState ( props.users ?? [] );
    const [ errors, setErrors ]       = useState ( [] );
    const [ message, setMessage ]     = useState ( '' );
    const [ isSending, setIsSending ] = useState ( false );
    const messagesEndRef              = useRef ( null );
    const audio                       = new Audio ( messageSound );
    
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
                ? props.user.id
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
            .post ( `/messages/${ props?.user?.id }/send`, {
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
    
    return (
        <>
            <Head title="Create Account" />
            <div className="container-fluid">
                <div className="row">
                    <div className="col-md-3 border-end bg-white">
                        <div className="vh-100 px-2 pb-4">
                            <Header />
                            <Search />
                            <Users users={ users } />
                        </div>
                    </div>
                    <div className="col-md-9">
                        <div
                            className="d-flex flex-row align-items-center justify-content-start gap-3 bg-white px-3 py-3 mb-3">
                            <img src={ DefaultImage } alt={ props?.user?.name }
                                 className="rounded-circle img-fluid"
                                 style={ { width: '50px', height: '50px' } } />
                            <div>
                                <h4 className="mb-0">{ props?.user?.name }</h4>
                                <GoDotFill className="text-success" /> Online
                            </div>
                        </div>
                        <ul className="list-unstyled py-0 messages-list">
                            {
                                messages &&
                                messages.length > 0 &&
                                messages.map ( ( message, index ) => (
                                    <Message message={ message } key={ index } />
                                ) )
                            }
                            <li ref={ messagesEndRef }></li>
                        </ul>
                        <MessageSendForm
                            sendMessage={ sendMessage }
                            message={ message }
                            isSending={ isSending }
                            errors={ errors }
                            setMessage={ setMessage } />
                    </div>
                </div>
            </div>
        </>
    )
}

Chat.layout = page => <Layout children={ page } />

export default Chat
