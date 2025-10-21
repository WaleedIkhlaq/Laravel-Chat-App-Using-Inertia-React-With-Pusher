<?php
    
    namespace App\Services;
    
    use App\Models\Message;
    
    class MessageService {
        
        public function store ( $request, $user ) {
            return Message ::create ( [
                                          'sender_id'   => auth () -> id (),
                                          'receiver_id' => $user -> id,
                                          'message'     => $request -> validated ( 'message' ),
                                      ] );
        }
        
    }
