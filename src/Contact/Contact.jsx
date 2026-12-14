
import './contact.css'
import { useState } from 'react';


const Contact = () => {

    const [result, setResult] = useState("");

    const onSubmit = async (event) => {
        event.preventDefault();
        setResult("Sending....");
        const formData = new FormData(event.target);
        formData.append("access_key", "6316c65e-bf6d-4686-800a-063217b89dac");

        try {
            const response = await fetch("https://api.web3forms.com/submit", {
                method: "POST",
                body: formData
            });

            const data = await response.json();
            if (data.success) {
                setResult("Form Submitted Successfully");
                event.target.reset();
            } else {
                console.error("Web3Forms rejected it:", data);
                setResult(data.message || "Something went wrong — try again?");
            }
        } catch (error) {
            console.error(error);
            setResult("Couldn't reach the server. Check your connection.");
        }
    };

    return (
        <section id='contact' className='section-div'>
            <p className='section-label'>// 05</p>
            <h2 className='section-titles'>Contact</h2>
            <div id='contact-div'>
                <div id='get-in-touch'>
                    <h3 id='lets-talk'>Let's Talk!</h3>
                    <p id='lets-talk-p'>
                        I'm looking for new-grad software engineering roles starting after May 2027.
                        Hiring, have a project in mind, or just want to chat? Send a message and I'll reply quickly.
                    </p>
                    <div className='contact-links'>
                        <a href='https://www.linkedin.com/in/simioncartis' target="_blank" rel="noreferrer" className='btn'>LinkedIn</a>
                        <a href='https://github.com/scartisp' target="_blank" rel="noreferrer" className='btn'>GitHub</a>
                        <a href='/Simion_Cartis_Resume.pdf' target="_blank" rel="noreferrer" className='btn btn-primary'>Resume</a>
                    </div>
                </div>
                <form className='win send-email' onSubmit={onSubmit}>
                    <div className='win-bar'>
                        <span className='dot'></span><span className='dot'></span><span className='dot'></span>
                        <span className='win-name'>new_message.txt</span>
                    </div>
                    <div className='form-body'>
                        <label htmlFor='name'>Name</label>
                        <input id='name' type="text" name="name" placeholder='Your name' required />

                        <label htmlFor='email'>Email</label>
                        <input id='email' type="email" name="email" placeholder='you@company.com' required />

                        <label htmlFor='message'>Message</label>
                        <textarea id='message' name="message" placeholder='Your message' required></textarea>

                        <button id='send-button' className='btn btn-primary' type="submit">Send ↵</button>
                        <span className='form-result' aria-live='polite'>{result}</span>

                        <input type='hidden' name='subject' value='New message from portfolio' />
                    </div>
                </form>
            </div>
        </section>
    )
};

export default Contact;
