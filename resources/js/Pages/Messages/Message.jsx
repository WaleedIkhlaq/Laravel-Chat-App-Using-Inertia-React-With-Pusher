import { usePage } from "@inertiajs/react";

function Message ( { message } ) {
    const { auth } = usePage ().props;
    return (
        <>
            <li className={ `mb-0 px-3 py-2 w-50 message ${ message.sender_id === auth?.user?.id ? 'sent' : 'received' }` }>
                <p className={ `mb-1 d-inline-block bg-gradient w-auto px-3 py-3 message-body rounded-5 ${ message.sender_id === auth?.user?.id ? 'text-white bg-purple' : 'text-black bg-light-purple' }` }>
                    { message?.message }
                </p>
                <p className="time mb-0">{ message?.created_at }</p>
            </li>
        </>
    )
}

export default Message
