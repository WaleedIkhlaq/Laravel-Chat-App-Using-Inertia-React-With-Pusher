import Layout from '@/Layouts/Layout.jsx'
import { Head, useForm, Link } from '@inertiajs/react'
import { IoIosEyeOff, IoMdEye } from "react-icons/io";
import { useState } from "react";
import Logo from '../../assets/images/logo.svg';
import Errors from "@/Errors.jsx";

function Index () {
    const [ showPassword, setShowPassword ]                  = useState ( false );
    const { data, setData, post, processing, errors, reset } = useForm ( {
                                                                             email   : '',
                                                                             password: '',
                                                                         } );
    
    function togglePassword () {
        setShowPassword ( !showPassword );
    }
    
    function authenticate ( e ) {
        e.preventDefault ();
        post ( '/', {
            preserveScroll: true,
            onError       : () => reset ( 'password' ),
        } )
    }
    
    return (
        <>
            <Head title="Login" />
            <section className="pt-5">
                <div className="container">
                    <div className="row">
                        <div className="col-md-6 offset-md-3">
                            <img src={ Logo } alt="logo" className="w-25 mx-auto mb-3 d-block" />
                            <Errors />
                            <div className="bg-white shadow px-4 py-5">
                                <h2 className="color-purple fw-bold">Welcome to QuickChat</h2>
                                <p className="text-black mb-5">
                                    Log in to start real time conversations and stay connected instantly with your
                                    friends
                                    and colleagues.
                                </p>
                                
                                <form method="POST" onSubmit={ authenticate }>
                                    <div className="row g-4">
                                        <div className="form-group col-md-12">
                                            <label htmlFor="email" className="label-required">Email</label>
                                            <input type="email" name="email" autoFocus={ true }
                                                   value={ data.email } required={ true }
                                                   className={ `form-control ${ errors.email ? 'input-error' : '' }` }
                                                   id="email"
                                                   onChange={ e => setData ( 'email', e.target.value ) } />
                                            { errors.email &&
                                              <div className="text-danger fs-7">{ errors.email }</div> }
                                        </div>
                                        
                                        <div className="form-group col-md-12 position-relative">
                                            <label htmlFor="password" className="label-required">Password</label>
                                            <input type={ showPassword ? 'text' : 'password' } name="password"
                                                   id="password" required={ true }
                                                   value={ data.password }
                                                   className={ `form-control ${ errors.password ? 'input-error' : '' }` }
                                                   onChange={ e => setData ( 'password', e.target.value ) } />
                                            <div className="position-absolute" style={ { top: '23px', right: '12px' } }>
                                                <button type="button" className="btn text-black"
                                                        onClick={ togglePassword }>
                                                    { showPassword ? <IoMdEye className="color-purple" /> :
                                                        <IoIosEyeOff className="color-purple" /> }
                                                </button>
                                            </div>
                                            { errors.password &&
                                              <div className="text-danger fs-7">{ errors.password }</div> }
                                        </div>
                                        
                                        <div className="col-md-6">
                                            <button type="submit" disabled={ processing }
                                                    className="btn bg-purple bg-gradient d-flex justify-content-center align-items-center w-auto mb-4 text-white px-5">
                                                Login
                                            </button>
                                        </div>
                                    </div>
                                </form>
                                <p className="d-flex flex-row gap-1 text-dark mb-0">
                                    New on our platform?
                                    <Link href="/register" className="color-purple fw-bold text-decoration-none">
                                        Create an account
                                    </Link>
                                </p>
                            </div>
                        </div>
                    </div>
                </div>
            </section>
        </>
    )
}

Index.layout = page => <Layout children={ page } />

export default Index
