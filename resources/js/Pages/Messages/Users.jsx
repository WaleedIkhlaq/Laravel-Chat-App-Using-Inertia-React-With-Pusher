import DefaultImage from '../../assets/images/default-profile-picture-grey-male-icon.webp';

function Users ( { users, setActiveChat, activeChat } ) {
    return (
        <>
            <ul className="online-users list-unstyled overflow-auto">
                {
                    users &&
                    users.length > 0 &&
                    users.map ( ( _user, index ) => (
                        <li className={ `mb-1 py-2 px-2 w-100 online-user ${ _user.id === activeChat?.id ? 'bg-light-purple bg-gradient' : '' }` }
                            key={ index }>
                            <div className="d-flex flex-row align-items-center justify-content-between gap-2 w-100"
                                 onClick={ () => setActiveChat ( _user ?? null ) }>
                                <div className="d-flex justify-content-start align-items-center flex-row gap-3">
                                    <img src={ DefaultImage } alt={ _user.name }
                                         className="rounded-circle img-fluid"
                                         style={ { width: '45px', height: '45px' } } />
                                    <div>
                                        <h6 className="mb-1 fs-7 fw-bold text-dark">{ _user.name }</h6>
                                        <p className="text-muted fs-8 mb-0">
                                            { _user.last_message || 'Start a chat' }
                                        </p>
                                    </div>
                                </div>
                                <div className="d-flex justify-content-end flex-column align-items-end flex-row">
                                    <p className="mb-0 text-muted fs-8">
                                        { _user.last_message_time || '' }
                                    </p>
                                </div>
                            </div>
                        </li>
                    ) )
                }
            </ul>
        </>
    )
}

export default Users
