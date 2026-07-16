
const Rightcard = (props) => {
    return (
        <div className="h-full w-80 rounded-4xl shrink-0 overflow-hidden relative bg-blue-300">
            <img className="h-full object-cover" src={props.img} alt="" />
            <div className='h-full w-full absolute top-0 left-0 p-6 flex flex-col justify-between'>
                <h2 className="bg-white rounded-full h-12 w-12 flex items-center justify-center text-3xl font-semibold">{props.number}</h2>
                <div>
                    <p className="text-xl text-white mb-14 leading-normal">{props.intro}</p>
                    <div className="flex justify-between">
                        <button className={`${props.color} text-white font-medium px-8 py-2 rounded-full`}>{props.tag}</button>
                        <button className="bg-blue-400 text-white font-medium px-4 py-2 rounded-full"><i className="ri-arrow-right-line"></i></button>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default Rightcard
