import ListCourse from "./Ex1/ListCourse"
import Calculation from "./Ex2/Calculation"
import UserInfo from "./Ex3/UserInfo"
import ColorBox from "./Ex4/ColorBox"
import FormatName from "./Ex5/FormatName"
import AdminIndex from "./Ex6/AdminIndex"
import UserLayout from "./Ex7/UserLayout"


function App() {
   
  return (
    <>
      <ListCourse />
      <Calculation />
      <UserInfo />
      <div>
        <h2>Ex4: ColorBox</h2>
        <div style={{ display: "flex", justifyContent: "space-between" }}>
          <ColorBox color="red" />
          <ColorBox color="blue" />
          <ColorBox color="green" />
        </div>
      </div>
      <FormatName />
      <AdminIndex />
      <UserLayout />
    </>
  )
}

export default App
