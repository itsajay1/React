import Rightcard from './Rightcard'
const RightContent = (props) => {
  return (
    <div id = 'right' className=' flex overflow-x-auto flex-nowrap gap-10 p-6 rounded-4xl w-7/10 h-full'>
      {props.users.map(function (elem, idx) {
        return <Rightcard key={idx} color={elem.color} img={elem.img} intro={elem.intro} tag={elem.tag} number={idx + 1} />
      })}
    </div>
  )
}

export default RightContent
