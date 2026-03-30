export default function QualificationTable() {
  return (
    <table border="1">
      <tbody>
        <tr>
          <td><b>Sl.No.</b></td>
          <td><b>Examination</b></td>
          <td><b>Board</b></td>
          <td><b>Percentage</b></td>
          <td><b>Year of Passing</b></td>
        </tr>

        <tr>
          <td>1</td>
          <td>Class X</td>
          <td><input type="text" name="ClassX_Board" /></td>
          <td><input type="text" name="ClassX_Percentage" /></td>
          <td><input type="text" name="ClassX_Year" /></td>
        </tr>

        <tr>
          <td>2</td>
          <td>Class XII</td>
          <td><input type="text" name="ClassXII_Board" /></td>
          <td><input type="text" name="ClassXII_Percentage" /></td>
          <td><input type="text" name="ClassXII_Year" /></td>
        </tr>

        <tr>
          <td>3</td>
          <td>Graduation</td>
          <td><input type="text" name="Graduation_Board" /></td>
          <td><input type="text" name="Graduation_Percentage" /></td>
          <td><input type="text" name="Graduation_Year" /></td>
        </tr>

        <tr>
          <td>4</td>
          <td>Masters</td>
          <td><input type="text" name="Masters_Board" /></td>
          <td><input type="text" name="Masters_Percentage" /></td>
          <td><input type="text" name="Masters_Year" /></td>
        </tr>

        <tr>
          <td></td>
          <td></td>
          <td>(10 char max)</td>
          <td>(upto 2 decimal)</td>
          <td></td>
        </tr>
      </tbody>
    </table>
  );
}