<?php
    
    namespace App\Models;
    
    use Illuminate\Database\Eloquent\Casts\Attribute;
    use Illuminate\Database\Eloquent\Model;
    
    class Message extends Model {
        
        protected $guarded = [];
        
        protected function createdAt (): Attribute {
            return Attribute ::make (
                get: fn ( string $value ) => date ( 'g:i A', strtotime ( $value ) ),
            );
        }
        
    }
