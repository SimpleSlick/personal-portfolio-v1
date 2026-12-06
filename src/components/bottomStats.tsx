import Status from "./status";
import DoughnutChart from "./doughnutChart";

const bottomStats = () => {
  return (
    <section className="grid w-full grid-cols-1 gap-4 md:grid-cols-2">
        <Status />
        <DoughnutChart />
    </section>
  )
}

export default bottomStats