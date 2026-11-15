import BreadCrumb from "../../components/BreadCrumb";
import SubCategoryTable from "../../components/SubCategoryTable";

export default function ViewSubCategory() {

  return (

    <>

      <BreadCrumb
        items={[
          "Home",
          "Sub Category",
          "View"
        ]}
      />

      <SubCategoryTable />

    </>

  );

}