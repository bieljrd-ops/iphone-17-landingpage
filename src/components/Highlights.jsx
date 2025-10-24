function Highlights (){

const systemphone = [
    {value: '48MP', label: 'Principal', description: 'Sensor quad-pixel com foco automático', color: 'text-blue-600'},
    {value: '12MP', label: 'Ultra Wide', description: 'Campo de visão de 120° com modo noturno', color: 'text-orange-500'},
    {value: '12MP', label: 'Telefoto 5x', description: 'Zoom óptico de 5x com estabilização', color: 'text-blue-600'}

]

    return (
        
        <section className="bg-black py-20 px-6" id="design">

            <div className="max-w-7xl mx-auto">

                <div className="text-center mb-16"> 
                    <h2 className="text-5xl font-bold mb-4">Designer Revolucionário</h2>
                    <p className="text-xl text-gray-400">Cada detalhe foi pensado para criar a melhor experiência</p>
                </div>

                <div className="grid grid-col-2 gap-8 mb-16">
                    <div className="bg-gray-900 rounded-3xl p-8">
                        <img className="w-full rounded-2xl mb-4 " src="../../public/img/titanium-design.jpg" alt="iPhone titânium" />
                        <h3 className="font-bold mb-2 text-3xl ">Titânio Premium</h3>
                        <p className="text-gray-300">Estrutura em titânio de grau aeroespacial. O smartphone mais forte e leve.</p>
                    </div>
                

                    <div className="bg-gray-900 rounded-3xl p-8">
                        <img className="w-full rounded-2xl mb-4 " src="../../public/img/ios-features.jpg" alt="ios 2025" />
                        <h3 className="font-bold mb-2 text-3xl ">ios 26</h3>
                        <p className="text-gray-300">Sistema operacional mais avançado do mundo com IA integrada.</p>
                    </div>

                </div>

                <div className="bg-gray-900 rounded-3xl p-12 mb-16" id="performance">

                    <h3 className="text-4xl font-bold mb-6 text-gradient ">A18 Pro</h3>
                    <p className="text-gray-300 mb-6">O chip mais poderoso em um smartphone.</p>
                    <img className="w-full rounded-2xl mb-6" src="../../public/img/chip-a18-pro.jpg" alt="Chip a18" />

                    <ul className="space-y-3 text-gray-300">
                        <li>• CPU 20% mais rápida.</li>
                        <li>• GPU 25% mais eficiente.</li>
                        <li>• Neural Engine com 16 núcleos.</li>
                        <li>• Ray tracing acelerado por hardware.</li>
                    </ul>

                </div>

                <div id="camera" className="text-center">
                   <h3 className="text-4xl font-bold mb-10">Sistema de câmera Pro avançado</h3>

                   
                    <div className="p-6 mb-6 md:grid grid-cols-3 gap-6" >
                        {systemphone.map ( (systemphone,index) => (
                        <div key={index} className="bg-gray-900 rounded-2xl p-8 hover:scale-105 duration-300 cursor-pointer mb-6">
                            <p className={`text-4xl font-bold ${systemphone.color}`}>{systemphone.value}</p>
                            <p className="text-xl font-semibold mb-2">{systemphone.label}</p>
                            <p className="text-gray-400">{systemphone.description}</p>
                        </div>
                    ))}
                    </div>
                   
                </div>

            </div>

        </section>

    )

}
export default Highlights