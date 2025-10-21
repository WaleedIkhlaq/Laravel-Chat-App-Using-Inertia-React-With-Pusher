<?php
    
    namespace Database\Seeders;
    
    use App\Models\User;
    use Illuminate\Database\Console\Seeds\WithoutModelEvents;
    use Illuminate\Database\Seeder;
    use Illuminate\Support\Facades\Hash;
    
    class DatabaseSeeder extends Seeder {
        use WithoutModelEvents;
        
        public function run (): void {
            User ::factory ( 10 ) -> create ();
            
            User ::factory () -> create ( [
                                              'name'     => 'Waleed Ikhlaq',
                                              'email'    => 'waleedikhlaq2@gmail.com',
                                              'password' => Hash ::make ( 'password' )
                                          ] );
        }
    }
