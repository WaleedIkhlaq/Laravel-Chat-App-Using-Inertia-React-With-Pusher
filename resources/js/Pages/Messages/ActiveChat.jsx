import Message from "@/Pages/Messages/Message.jsx";
import MessageSendForm from "@/Pages/Messages/MessageSendForm.jsx";
import DefaultImage from '../../assets/images/default-profile-picture-grey-male-icon.webp';
import { GoDotFill } from "react-icons/go";

function ActiveChat ( {
                          messages,
                          messagesEndRef,
                          activeChat,
                          sendMessage,
                          message,
                          isSending,
                          errors,
                          setMessage
                      } ) {
    return (
        <>
            <div
                className="d-flex flex-row align-items-center justify-content-start gap-3 bg-white px-3 py-3 mb-3">
                <img src={ DefaultImage } alt={ activeChat?.name }
                     className="rounded-circle img-fluid"
                     style={ { width: '50px', height: '50px' } } />
                <div>
                    <h4 className="mb-0">{ activeChat?.name }</h4>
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
        </>
    )
}

export default ActiveChat
