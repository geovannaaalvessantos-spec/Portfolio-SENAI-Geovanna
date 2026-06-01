import Image from "next/image"

export default function Sobre(){
    return(
        <section id="sobre"
        className="min-h-screen bg-blue-900 text-blue-100 flex items-center justify-center px-8 py-20"
        >
            <div className="max-w-6xl w-full grid md:grid-cols-2 gap-12 items-center">

                <div>
                    <h2 
                    className="text-5xl font-bold mb-6 text-blue-200"
                    >
                    Sobre Mim
                    </h2>

                    <p className="text-lg text-blue-200 leading-8 mb-6">
                        Olá, me chamo Evely Geovanna e sou estudante do ensino médio
                        no SESI Petrolina e estou cursando Técnico em Desenvolvimento
                        de Sistemas pelo SENAI. Tenho interesse em desenvolvimento de
                        software e estou construindo minha base em programação, com foco em
                        aprender boas práticas e desenvolver projetos práticos.
                        Senai - PE 2026
                    </p>

                    <button className="bg-blue-700 hover:bg-blue-600 text-white px-6 py-3 rounded-lg shadow-md">
                        Ver Projetos
                    </button>
                </div>

            
                <div className="flex justify-center">
                    <Image 
                    src="/logoo.jpg"
                    width={400}
                    height={400}
                    alt="Foto do aluno"
                    className="rounded-2xl shadow-2xl object-cover"
                    />
                </div>

            </div>
        </section>
    )
}