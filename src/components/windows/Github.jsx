import githubData from "../../assets/github.json"
import MacWindow from './MacWindow'
import "./github.scss"

// console.log(githubData)

const GitCard=({data={id:1, image:"", title:"", description:"", tags:[], repoLink:"", demoLink:""}})=>{
    console.log(data)
    return <div className="card">
        <img src={data.image}/>
        <h1>{data.title}</h1>
        <p className="description">{data.description}</p>
        <div className="tags">
            {
                data.tags.map(tag=><p className="tag">{tag}</p>)
            }
        </div>
        <div className="urls">
            <a href={data.repoLink}>Repository</a>
            {data.demoLink && <a href={data.demoLink}>Demo link</a>}
        </div>
    </div>
}

const Github = ({windowName, setWindowsState}) => {
  return (
    <MacWindow windowName={windowName} setWindowsState={setWindowsState}>
        <div className="cards">
            {githubData.map(project=>{
                return <GitCard data={project} />
            })}
        </div>
    </MacWindow>
  )
}

export default Github