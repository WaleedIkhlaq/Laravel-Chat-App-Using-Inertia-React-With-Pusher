<?php
    
    namespace App\Models;
    
    // use Illuminate\Contracts\Auth\MustVerifyEmail;
    use Illuminate\Database\Eloquent\Casts\Attribute;
    use Illuminate\Database\Eloquent\Factories\HasFactory;
    use Illuminate\Database\Eloquent\Relations\HasMany;
    use Illuminate\Database\Eloquent\Relations\HasOne;
    use Illuminate\Foundation\Auth\User as Authenticatable;
    use Illuminate\Notifications\Notifiable;
    
    class User extends Authenticatable {
        
        use HasFactory, Notifiable;
        
        protected $fillable = [ 'name', 'email', 'password', ];
        
        protected $hidden = [
            'email_verified_at',
            'password',
            'remember_token',
            'created_at',
            'updated_at',
        ];
        
        protected function casts (): array {
            return [
                'email_verified_at' => 'datetime',
                'password'          => 'hashed',
            ];
        }
        
        protected function createdAt (): Attribute {
            return Attribute ::make (
                get: fn ( string $value ) => date ( 'g:i A', strtotime ( $value ) ),
            );
        }
        
        public function getLastMessageAttribute () {
            $user_id = auth () -> id ();
            
            return Message ::where ( function ( $query ) use ( $user_id ) {
                $query -> where ( 'sender_id', $user_id )
                    -> where ( 'receiver_id', $this -> id );
            } )
                -> orWhere ( function ( $query ) use ( $user_id ) {
                    $query -> where ( 'sender_id', $this -> id )
                        -> where ( 'receiver_id', $user_id );
                } )
                -> latest ()
                -> first ();
        }
    }
