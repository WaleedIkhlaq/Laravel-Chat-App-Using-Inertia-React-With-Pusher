<?php
    
    use App\Http\Controllers\LoginController;
    use App\Http\Controllers\LogoutController;
    use App\Http\Controllers\MessageController;
    use App\Http\Controllers\RegisterController;
    use Illuminate\Support\Facades\Route;
    
    Route ::middleware ( [ 'web', 'guest', 'throttle:60,1' ] ) -> group ( function () {
        Route ::get ( '/', [ LoginController::class, 'index' ] )
            -> name ( 'login' );
        
        Route ::post ( '/', [ LoginController::class, 'authenticate' ] )
            -> name ( 'authenticate' );
        
        Route ::get ( 'register', [ RegisterController::class, 'index' ] )
            -> name ( 'register' );
        
        Route ::post ( 'register', [ RegisterController::class, 'register' ] )
            -> name ( 'create-account' );
    } );
    
    Route ::middleware ( [ 'web', 'auth' ] ) -> group ( function () {
        Route ::post ( 'logout', [ LogoutController::class, 'logout' ] )
            -> name ( 'logout' );
        
        Route ::post ( 'messages/{user}/send', [ MessageController::class, 'send' ] )
            -> name ( 'send' );
        
        Route ::get ( 'messages/{user}/fetch', [ MessageController::class, 'fetch' ] )
            -> name ( 'fetch' );
        
        Route ::resource ( 'messages', MessageController::class ) -> only ( 'index' );
    } );
