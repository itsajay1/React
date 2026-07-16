import LeftContent from './LeftContent'
import RightContent from './RightContent'

const Page1Content = (props) => {
  return (
    <div className = 'flex items-center gap-10 px-18 py-10 h-[90vh] w-full'>
      <LeftContent />
      <RightContent users={props.users} />
    </div>
  )
}

export default Page1Content
