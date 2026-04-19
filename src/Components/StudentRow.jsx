const StudentRow = ({ student, onUpdateScore }) => {
  const isPass = student.score >= 40;

  return (
    <tr>
      <td>{student.name}</td>
      <td>
        <input 
          className="score-input"
          type="number" 
          value={student.score} 
          onChange={(e) => onUpdateScore(student.id, e.target.value)}
        />
      </td>
      <td className={isPass ? 'pass' : 'fail'}>
        {isPass ? 'Pass' : 'Fail'}
      </td>
    </tr>
  );
};

export default StudentRow;