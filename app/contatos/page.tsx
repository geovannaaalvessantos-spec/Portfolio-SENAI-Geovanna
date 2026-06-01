import {  FaEnvelope, FaGithub, FaLinkedin } from "react-icons/fa"

export default function Contatos (){
    return(
        <section id="contato"
        className="min-h-screen bg-blue-900 
        text-blue-100 flex items-center
        justify-center px-8"
        >
        <div className="text-center">
            <h2 className="text-3xl font-bold mb-4 text-blue-200">
                Contato
            </h2>

            <p className="text-blue-200">
                Vamos conversar sobre Tecnologia, projetos e oportunidades...
            </p>

            <div className="flex flex-col gap-6 p-10">

                <a href="" target="_blank" 
                className="flex justify-center items-center gap-5 bg-blue-800 hover:bg-blue-700 px-8 py-4 rounded-lg shadow-md">
                    <FaLinkedin />
                    LinkedIn
                </a>

                <a href="" target="_blank" 
                className="flex justify-center items-center gap-5 bg-blue-800 hover:bg-blue-700 px-8 py-4 rounded-lg shadow-md">
                    <FaGithub />
                    GitHub
                </a>

                <a href="" target="_blank" 
                className="flex justify-center items-center gap-5 bg-blue-800 hover:bg-blue-700 px-8 py-4 rounded-lg shadow-md">
                    <FaEnvelope />
                    E-mail
                </a>

            </div>

        </div>
        </section>
    )
}