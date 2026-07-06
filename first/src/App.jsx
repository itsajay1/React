import Card from "./componenets/Card"

const App = () => {
  const jobOpenings = [
    {
      brandLogo: "https://www.google.com/favicon.ico",
      companyName: "Google",
      datePosted: "2 days ago",
      post: "Frontend Software Engineer",
      tag1: "Full Time",
      tag2: "Junior Level",
      pay: "$68/hr",
      location: "Mountain View, CA, USA"
    },
    {
      brandLogo: "https://www.apple.com/favicon.ico",
      companyName: "Apple",
      datePosted: "5 days ago",
      post: "iOS Software Engineer",
      tag1: "Full Time",
      tag2: "Mid Level",
      pay: "$74/hr",
      location: "Cupertino, CA, USA"
    },
    {
      brandLogo: "https://www.meta.com/favicon.ico",
      companyName: "Meta",
      datePosted: "1 week ago",
      post: "Backend Software Engineer",
      tag1: "Full Time",
      tag2: "Senior Level",
      pay: "$82/hr",
      location: "Menlo Park, CA, USA"
    },
    {
      brandLogo: "https://www.amazon.com/favicon.ico",
      companyName: "Amazon",
      datePosted: "3 days ago",
      post: "Cloud Support Engineer",
      tag1: "Full Time",
      tag2: "Entry Level",
      pay: "$55/hr",
      location: "Seattle, WA, USA"
    },
    {
      brandLogo: "https://www.netflix.com/favicon.ico",
      companyName: "Netflix",
      datePosted: "2 weeks ago",
      post: "Full Stack Developer",
      tag1: "Full Time",
      tag2: "Senior Level",
      pay: "$95/hr",
      location: "Los Gatos, CA, USA"
    },
    {
      brandLogo: "https://www.microsoft.com/favicon.ico",
      companyName: "Microsoft",
      datePosted: "6 days ago",
      post: "Software Development Engineer",
      tag1: "Full Time",
      tag2: "Junior Level",
      pay: "$66/hr",
      location: "Redmond, WA, USA"
    },
    {
      brandLogo: "https://www.adobe.com/favicon.ico",
      companyName: "Adobe",
      datePosted: "10 days ago",
      post: "UI/UX Engineer",
      tag1: "Part Time",
      tag2: "Mid Level",
      pay: "$61/hr",
      location: "San Jose, CA, USA"
    },
    {
      brandLogo: "https://www.uber.com/favicon.ico",
      companyName: "Uber",
      datePosted: "4 weeks ago",
      post: "Android Developer",
      tag1: "Full Time",
      tag2: "Senior Level",
      pay: "$78/hr",
      location: "San Francisco, CA, USA"
    },
    {
      brandLogo: "https://www.airbnb.com/favicon.ico",
      companyName: "Airbnb",
      datePosted: "8 days ago",
      post: "React Developer",
      tag1: "Contract",
      tag2: "Mid Level",
      pay: "$70/hr",
      location: "San Francisco, CA, USA"
    },
    {
      brandLogo: "https://www.nvidia.com/favicon.ico",
      companyName: "NVIDIA",
      datePosted: "10 weeks ago",
      post: "AI Software Engineer",
      tag1: "Full Time",
      tag2: "Senior Level",
      pay: "$90/hr",
      location: "Santa Clara, CA, USA"
    }
  ];

  return (

    <div className="parent">
      {jobOpenings.map(function (item, idx) {
        return <div key={idx}>
          <Card
            brandLogo={item.brandLogo}
            companyName={item.companyName}
            datePosted={item.datePosted}
            post={item.post}
            tag1={item.tag1}
            tag2={item.tag2}
            pay={item.pay}
            location={item.location}
          />
        </div>
      })}
    </div>
  )
}

export default App
