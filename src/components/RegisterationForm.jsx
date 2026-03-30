import FormRow from "./FormRow";
import QualificationTable from "./QualificationTable";

export default function RegistrationForm() {
  return (
    <form>
      <table border="2">
        <tbody>
          <tr>
            <td colSpan="2">
              <h2>STUDENT REGISTRATION FORM</h2>
            </td>
          </tr>

          <FormRow label="FIRST NAME">
            <input type="text" name="FirstName" />
            (max 30 characters a-z and A-Z)
          </FormRow>

          <FormRow label="LAST NAME">
            <input type="text" name="LastName" />
            (max 30 characters a-z and A-Z)
          </FormRow>

          <FormRow label="DATE OF BIRTH">
            Day:
            <select name="Birthday_Day">
              {[...Array(31)].map((_, i) => (
                <option key={i} value={i + 1}>
                  {i + 1}
                </option>
              ))}
            </select>

            Month:
            <select name="Birthday_Month">
              {[
                "Jan","Feb","Mar","Apr","May","Jun",
                "Jul","Aug","Sep","Oct","Nov","Dec"
              ].map((m, i) => (
                <option key={i}>{m}</option>
              ))}
            </select>

            Year:
            <select name="Birthday_Year">
              <option>2024</option>
              <option>2023</option>
            </select>
          </FormRow>

          <FormRow label="EMAIL ID">
            <input type="text" name="Email_Id" />
          </FormRow>

          <FormRow label="MOBILE NUMBER">
            <input type="text" name="Mobile_Number" />
            (10 digit number)
          </FormRow>

          <FormRow label="GENDER">
            Male <input type="radio" name="Gender" value="Male" />
            Female <input type="radio" name="Gender" value="Female" />
          </FormRow>

          <FormRow label="ADDRESS">
            <textarea name="Address" rows="4" cols="30"></textarea>
          </FormRow>

          <FormRow label="CITY">
            <input type="text" name="City" />
            (max 30 characters a-z and A-Z)
          </FormRow>

          <FormRow label="PIN CODE">
            <input type="text" name="Pin_Code" />
            (6 digit number)
          </FormRow>

          <FormRow label="STATE">
            <input type="text" name="State" />
            (max 30 characters a-z and A-Z)
          </FormRow>

          <FormRow label="COUNTRY">
            <input type="text" name="Country" />
          </FormRow>

          <FormRow label="HOBBIES">
            Drawing <input type="checkbox" name="Hobby_Drawing" />
            Singing <input type="checkbox" name="Hobby_Singing" />
            Dancing <input type="checkbox" name="Hobby_Dancing" />
            Sketching <input type="checkbox" name="Hobby_Sketching" />
            <br />
            Others <input type="checkbox" name="Hobby_Other" />
            <input type="text" name="Other_Hobby" />
          </FormRow>

          <FormRow label="QUALIFICATION">
            <QualificationTable />
          </FormRow>

          <FormRow label="COURSES APPLIED FOR">
            BCA <input type="radio" name="Course" value="BCA" />
            B.Com <input type="radio" name="Course" value="BCom" />
            B.Sc <input type="radio" name="Course" value="BSc" />
            B.A <input type="radio" name="Course" value="BA" />
          </FormRow>

          <tr>
            <td colSpan="2">
              <input type="submit" value="Submit" />
              <input type="reset" value="Reset" />
            </td>
          </tr>
        </tbody>
      </table>
    </form>
  );
}