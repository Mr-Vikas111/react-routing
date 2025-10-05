import { useParams, useSearchParams } from "react-router-dom"

export const Post = () => {

  let {category, id} = useParams() //

  let [searchParam, setSearchParam] = useSearchParams()
  
  console.log("search param",searchParam)
  console.log("search param",searchParam.get("search"))

  return (
    <>
    <h2>Post Page - {category}</h2>
    <h4>Id: {id}</h4>
    <h6>Search Name: {searchParam.get("search")}</h6>
    </>
  )
}
