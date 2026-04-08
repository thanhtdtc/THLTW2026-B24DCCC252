import { useEffect, useState } from "react";
import { Form, Select, Button, Table, message } from "antd";

export default function CreateExamForm() {

  const [subjects,setSubjects] = useState<any[]>([]);
  const [exam,setExam] = useState<any[]>([]);
  const [form] = Form.useForm();

  useEffect(()=>{

    const subjectData = JSON.parse(localStorage.getItem("subjects") || "[]");

    setSubjects(subjectData);

  },[])

  const createExam = (values:any)=>{

    const questions = JSON.parse(localStorage.getItem("questions") || "[]");
    const structures = JSON.parse(localStorage.getItem("examStructures") || "[]");

    // lấy cấu trúc đề của môn học
    const structureOfSubject = structures.filter(
      (s:any)=> s.subjectId === values.subjectId
    );

    if(structureOfSubject.length === 0){
      message.error("Môn học này chưa có cấu trúc đề");
      return;
    }

    let result:any[] = [];

    for(const s of structureOfSubject){

      const list = questions.filter(
        (q:any)=>
          q.subjectId === s.subjectId &&
          q.blockId === s.blockId &&
          q.difficulty === s.difficulty
      );

      if(list.length < s.quantity){
        message.error(`Không đủ câu hỏi mức ${s.difficulty}`);
        return;
      }

      const random = list
        .sort(()=>0.5 - Math.random())
        .slice(0,s.quantity);

      result=[...result,...random];
    }

    setExam(result);

    const exams = JSON.parse(localStorage.getItem("exams") || "[]");

    exams.push({
      id: Date.now(),
      subjectId: values.subjectId,
      questions: result
    });

    localStorage.setItem("exams", JSON.stringify(exams));

    message.success("Tạo đề thi thành công");
  };

  const columns = [
    {
      title:"Câu hỏi",
      dataIndex:"content"
    },
    {
      title:"Mức độ",
      dataIndex:"difficulty"
    }
  ];

  return(

    <>
    
    <Form form={form} layout="vertical" onFinish={createExam}>

      <Form.Item
        name="subjectId"
        label="Môn học"
        rules={[{required:true}]}
      >
        <Select placeholder="Chọn môn học">
          {subjects.map((s)=>(
            <Select.Option key={s.id} value={s.id}>
              {s.name}
            </Select.Option>
          ))}
        </Select>
      </Form.Item>

      <Button type="primary" htmlType="submit">
        Tạo đề
      </Button>

    </Form>

    <br/>

    <Table
      dataSource={exam}
      columns={columns}
      rowKey="id"
      pagination={false}
    />

    </>
  )

}