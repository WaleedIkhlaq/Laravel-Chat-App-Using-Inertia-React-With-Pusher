import { LuSend } from "react-icons/lu";

function MessageSendForm ( { sendMessage, message, setMessage, isSending, errors } ) {
    return (
        <>
            <form onSubmit={ sendMessage }>
                { errors?.message &&
                  <div className="text-danger fs-7">{ errors?.message }</div> }
                <div className="d-flex flex-row align-items-center justify-content-between">
                    <input type="text"
                           className={ `form-control` }
                           autoFocus={ true }
                           value={ message } required={ true }
                           name="message"
                           placeholder="Type message"
                           onChange={ e => setMessage ( e.target.value ) } />
                    <button type="submit" className="btn bg-purple text-white border-purple" disabled={ isSending }>
                        <LuSend />
                    </button>
                </div>
            </form>
        </>
    )
}

export default MessageSendForm
