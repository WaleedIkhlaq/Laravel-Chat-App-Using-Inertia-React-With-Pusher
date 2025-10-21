<?php
    
    namespace App\Http\Controllers;
    
    use App\Events\MessageSent;
    use App\Http\Requests\MessageFormRequest;
    use App\Models\User;
    use App\Services\MessageService;
    use App\Services\UserService;
    use Dflydev\DotAccessData\Exception\DataException;
    use Illuminate\Http\JsonResponse;
    use Illuminate\Http\RedirectResponse;
    use Illuminate\Support\Facades\DB;
    use Illuminate\Support\Facades\Log;
    use Inertia\Inertia;
    use Inertia\Response;
    
    class MessageController extends Controller {
        
        public function __construct ( protected MessageService $service, protected UserService $userService ) {
        }
        
        public function index (): Response {
            $users = $this -> userService -> all ();
            return Inertia ::render ( 'Messages/Index', compact ( 'users' ) );
        }
        
        public function fetch ( User $user ): JsonResponse {
            $messages = $this -> userService -> getMessages ( $user );
            return response () -> json ( $messages );
        }
        
        public function send ( MessageFormRequest $request, User $user ): JsonResponse | RedirectResponse {
            try {
                DB ::beginTransaction ();
                $message = $this -> service -> store ( $request, $user );
                DB ::commit ();
                
                broadcast ( new MessageSent ( $message ) ) -> toOthers ();
                
                return response () -> json ( [ 'message' => $message ] );
            }
            catch ( \Exception | DataException $e ) {
                DB ::rollBack ();
                Log ::critical ( $e );
                return redirect () -> back () -> withErrors ( $e -> getMessage () ) -> withinput ();
            }
        }
    }
