<?php
    
    use App\Models\Message;
    use App\Models\User;
    use Illuminate\Support\Facades\Broadcast;
    
    Broadcast ::channel ( 'chat.{id}', function ( User $user, int $senderId ) {
        return $user -> id === $senderId;
    } );
