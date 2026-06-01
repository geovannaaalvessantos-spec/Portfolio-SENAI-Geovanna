export default function Projetos (){

    const projetos = [
        {
            id:1,
            titulo:"Calculadora Simples",
            descricao:"Adição/Subtração/multiplicação/Divisão"

        }, 

        {
              id:2,
            titulo:"CRUD de Produtos",
            descricao:"CRUD de produtos"
        },

        {
            id:3,
            titulo:"Projeto Aplicativo Biblioteca",
            descricao:"Projeto Desenvolvimento de APPS - Biblioteca"
        }
    ]

    return(
        <section id="projetos"
        className="min-h-screen bg-blue-950 text-blue-100 py-20 px-8">
             <div className="max-w-6x1 mx-auto">
                <h2 
                className="text-5xl font-bold text-center mb-12 text-blue-200">
                    Meus Projetos
                </h2>
                
                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {projetos.map((projeto)=>(
                        <div key={projeto.id}
                        className="bg-blue-900 rounded-x1 
                        overflow-hidden shadow-lg 
                        hover:scale-105 transition duration-300 border border-blue-800"
                        >
                        <div className="p-6">
                            <h3 className="text-2x1 font-semibold mb-3 text-blue-100">
                                {projeto.titulo}
                            </h3>
                        </div>

                        <p className="text-blue-200 mb-4">
                            {projeto.descricao}
                        </p>

                        <button className="bg-blue-700 hover:bg-blue-600 text-white px-4 py-2 rounded-lg">
                            Ver projeto
                        </button>

                        </div>

                    ))}
                </div>
            </div>
        </section>
    )
}