import Section1 from './components/section1/Section1'
import Section2 from './components/section2/Section2'

const App = () => {
  const users = [
    {
      img: "https://i.pinimg.com/1200x/94/5e/c4/945ec457f1923c8b9cd71a53e67a0e71.jpg",
      intro: "Professional introduction to the product and its features. Some more text to make it longer and see how it looks in the card.",
      tag: "Satisfied",
      color: "bg-blue-400",
    },
    {
      img: "https://i.pinimg.com/736x/47/ad/f0/47adf0826ef718f427ad5f56589fa272.jpg",
      intro: "Something about the product and how it can help the user. Some more text to make it longer and see how it looks in the card.",
      tag: "Underbanked",
      color: "bg-green-400",
    },
    {
      img: "https://i.pinimg.com/736x/af/96/cb/af96cbe9496ec92fb65620859108213d.jpg",
      intro: "About quantum mechanics and how it can be applied to the product. Some more text to make it longer and see how it looks in the card.",
      tag: "Underbanked",
      color: "bg-yellow-400",
    },
    {
      img: "https://i.pinimg.com/736x/74/60/ff/7460ff20f74b3a4ba3c521462b2d4074.jpg",
      intro: "Professional introduction to the product and its features. Some more text to make it longer and see how it looks in the card.",
      tag: "Satisfied",
      color: "bg-purple-400",
    },
  ]

  return (
    <div >
      <Section1 users={users} />
      <Section2 />
    </div>
  )
}

export default App
