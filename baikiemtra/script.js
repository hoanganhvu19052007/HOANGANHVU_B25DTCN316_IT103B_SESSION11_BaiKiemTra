let students = [
  { id: 1, name: "Nguyen Văn A", score: 8.5, gender: "Nam" },
  { id: 2, name: "Trân Thị B", score: 4.2, gender: "Nữ" },
  { id: 3, name: "Lê Văn C", score: 9.0, gender: "Nam" },
  { id: 4, name: "Phạm Thị D", score: 5.5, gender: "Nữ" },
  { id: 5, name: "Hoang Van E", score: 3.8, gender: "Nam" },
];

const findPlayer = (students) => {
  return students.filter((stu) => stu.score >= 8);
};

const checkScore = (students) => {
  const check = students.some((student) => student.score < 4.0);
  return check ? "Có sinh viên yếu" : "Không có sinh viên yếu";
};

function studentLabel(students) {
  return students.map((stu) => `Tên: ${stu.name} - Điểm: ${stu.score}`);
}

console.log(findPlayer(students));
console.log(checkScore(students));
console.log(studentLabel(students));
