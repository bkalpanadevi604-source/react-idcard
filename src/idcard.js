import "./idcard.css";
function IdCard() {
  return (
    <div className="id-card">
        <div className="student_id"> 
            <div class="top_section">
      <div className="profile_photo">
        <img src="c:\Users\acer\Downloads\WhatsApp Image 2026-04-20 at 8.40.38 AM (1).jpeg"/>
      </div>
	  <center>
      <div class="student name">
        <ul class="student_info">
                  <li class="name">Name: kalpana</li>
                    <li class="age"><span class="bold">Age: 20</span></li>
        </ul>
      </div>
	  </center>
      </div>
        <div class="bottom_section">
      <div class="student_details">
        <ul>
                   <li><span class="bold">ID:</span> 525710</li>
                    <li><span class="bold">Course:</span> Full Stack Software Development</li>
                    <li><span class="bold">Class:</span> Bootcamp</li>
        </ul>
      </div>
    </div>
  </div>
    
      </div>
  );
}
export default IdCard;