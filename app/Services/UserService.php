<?php
    
    namespace App\Services;
    
    use App\Models\Message;
    use App\Models\User;
    use Illuminate\Database\Eloquent\Collection;
    
    class UserService {
        
        public function all () {
            return User ::where ( 'id', '!=', auth () -> id () )
                -> get ()
                -> map ( function ( $user ) {
                    return [
                        'id'                => $user -> id,
                        'name'              => $user -> name,
                        'email'             => $user -> email,
                        'last_message'      => $user -> last_message ?-> message ?? null,
                        'last_message_time' => $user -> last_message ?-> created_at ?? null,
                    ];
                } )
                -> sortByDesc ( 'last_message_time' )
                -> values ();
        }
        
        public function getMessages ( $user ): Collection {
            return Message ::whereAny ( [ 'sender_id', 'receiver_id' ], '=', $user -> id )
                -> get ();
        }
    }
