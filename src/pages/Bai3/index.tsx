import React,{useState,useEffect}from"react";
import{Layout,Tabs,Form,Input,Button,Table,Select,DatePicker,message,Popconfirm,Row,Col,Modal}from"antd";
import dayjs from"dayjs";
const{Content}=Layout;
const{Option}=Select;

interface Decision{id:number;soQD:string;ngayBanHanh:string;trichYeu:string;year:number;searchCount:number;}
interface FieldConfig{id:number;label:string;name:string;type:string;}
interface Diploma{id:number;soVaoSo:number;year:number;soHieu:string;msv:string;hoTen:string;ngaySinh:string;decisionId:number;extraFields:Record<string,any>;}

const slug=(s:string)=>s.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g,"").replace(/đ/g,"d").replace(/[^0-9a-z\s]/g,"").replace(/\s+/g,"_");

const App:React.FC=()=>{
const[decisionForm]=Form.useForm();
const[fieldForm]=Form.useForm();
const[diplomaForm]=Form.useForm();
const[searchForm]=Form.useForm();
const[editField,setEditField]=useState<FieldConfig|null>(null);

const[decisions,setDecisions]=useState<Decision[]>([]);
const[fields,setFields]=useState<FieldConfig[]>([]);
const[diplomas,setDiplomas]=useState<Diploma[]>([]);
const[searchResult,setSearchResult]=useState<Diploma[]>([]);
const[yearCounter,setYearCounter]=useState<Record<number,number>>({});

useEffect(()=>{
const d=localStorage.getItem("data");
if(d){
const p=JSON.parse(d);
setDecisions(p.decisions||[]);
setFields(p.fields||[]);
setDiplomas(p.diplomas||[]);
setYearCounter(p.yearCounter||{});
}},[]);

useEffect(()=>{
localStorage.setItem("data",JSON.stringify({decisions,fields,diplomas,yearCounter}));
},[decisions,fields,diplomas,yearCounter]);

const addDecision=(v:any)=>{
const year=new Date().getFullYear();
const n={id:Date.now(),soQD:v.soQD,ngayBanHanh:v.ngayBanHanh.format("YYYY-MM-DD"),trichYeu:v.trichYeu,year,searchCount:0};
setDecisions([...decisions,n]);
decisionForm.resetFields();
};

const deleteDecision=(id:number)=>setDecisions(decisions.filter(d=>d.id!==id));

const addField=(v:any)=>{
const name=slug(v.label)+"_"+Date.now();
const n={id:Date.now(),label:v.label,name,type:v.type};
setFields([...fields,n]);
fieldForm.resetFields();
};

const updateField=(v:any)=>{
if(editField){
const list=fields.map(f=>f.id===editField.id?{...f,label:v.label,type:v.type}:f);
setFields(list);
setEditField(null);
}
};

const deleteField=(id:number)=>setFields(fields.filter(f=>f.id!==id));

const addDiploma=(v:any)=>{
const extra:any={};
fields.forEach(f=>{
let val=v[f.name];
if(dayjs.isDayjs(val))val=val.format("YYYY-MM-DD");
extra[f.label]=val;
});
const year=new Date().getFullYear();
const current=yearCounter[year]||1;
const n={id:Date.now(),soVaoSo:current,year,soHieu:v.soHieu,msv:v.msv,hoTen:v.hoTen,ngaySinh:v.ngaySinh.format("YYYY-MM-DD"),decisionId:v.decisionId,extraFields:extra};
setDiplomas([...diplomas,n]);
setYearCounter({...yearCounter,[year]:current+1});
diplomaForm.resetFields();
};

const searchDiploma=(v:any)=>{
const{soHieu,soVaoSo,msv,hoTen,ngaySinh}=v;
const count=[soHieu,soVaoSo,msv,hoTen,ngaySinh].filter(Boolean).length;
if(count<2)return message.error("Nhập ít nhất 2 điều kiện");
const r=diplomas.filter(d=>
(!soHieu||d.soHieu.includes(soHieu))&&
(!soVaoSo||d.soVaoSo===Number(soVaoSo))&&
(!msv||d.msv.includes(msv))&&
(!hoTen||d.hoTen.toLowerCase().includes(hoTen.toLowerCase()))&&
(!ngaySinh||d.ngaySinh===ngaySinh.format("YYYY-MM-DD"))
);
setSearchResult(r);
if(r.length>0){
const decIds=[...new Set(r.map(x=>x.decisionId))];
const list=decisions.map(d=>decIds.includes(d.id)?{...d,searchCount:d.searchCount+1}:d);
setDecisions(list);
}
};

const decisionColumns=[
{title:"Số QĐ",dataIndex:"soQD"},
{title:"Ngày",dataIndex:"ngayBanHanh"},
{title:"Trích yếu",dataIndex:"trichYeu"},
{title:"Năm",dataIndex:"year"},
{title:"Lượt tra cứu",dataIndex:"searchCount"},
{title:"Xóa",render:(_:any,r:Decision)=>(<Popconfirm title="Xóa?" onConfirm={()=>deleteDecision(r.id)}><Button danger>Xóa</Button></Popconfirm>)}
];

const fieldColumns=[
{title:"Tên trường",dataIndex:"label"},
{title:"Kiểu",dataIndex:"type"},
{title:"Sửa",render:(_:any,r:FieldConfig)=>(<Button onClick={()=>{setEditField(r);fieldForm.setFieldsValue(r);}}>Sửa</Button>)},
{title:"Xóa",render:(_:any,r:FieldConfig)=>(<Popconfirm title="Xóa?" onConfirm={()=>deleteField(r.id)}><Button danger>Xóa</Button></Popconfirm>)}
];

const diplomaColumns=[
{title:"Số vào sổ",dataIndex:"soVaoSo"},
{title:"Năm",dataIndex:"year"},
{title:"Số hiệu",dataIndex:"soHieu"},
{title:"MSV",dataIndex:"msv"},
{title:"Họ tên",dataIndex:"hoTen"},
{title:"Thông tin thêm",render:(_:any,r:Diploma)=>(<div>{Object.entries(r.extraFields).map(([k,v])=>(<div key={k}>{k}:{String(v)}</div>))}</div>)}
];

return(
<Layout style={{padding:20}}>
<Content>
<Tabs defaultActiveKey="3">

<Tabs.TabPane tab="Quyết định" key="1">
<Form form={decisionForm} layout="inline" onFinish={addDecision}>
<Form.Item name="soQD" rules={[{required:true}]}><Input placeholder="Số QĐ"/></Form.Item>
<Form.Item name="ngayBanHanh" rules={[{required:true}]}><DatePicker/></Form.Item>
<Form.Item name="trichYeu" rules={[{required:true}]}><Input placeholder="Trích yếu"/></Form.Item>
<Button type="primary" htmlType="submit">Thêm</Button>
</Form>
<Table dataSource={decisions} columns={decisionColumns} rowKey="id"/>
</Tabs.TabPane>

<Tabs.TabPane tab="Cấu hình biểu mẫu" key="2">
<Form form={fieldForm} layout="inline" onFinish={editField?updateField:addField}>
<Form.Item name="label" rules={[{required:true}]}><Input placeholder="Tên trường"/></Form.Item>
<Form.Item name="type" rules={[{required:true}]}>
<Select style={{width:150}}>
<Option value="string">String</Option>
<Option value="number">Number</Option>
<Option value="date">Date</Option>
</Select>
</Form.Item>
<Button type="primary" htmlType="submit">{editField?"Cập nhật":"Thêm"}</Button>
</Form>
<Table dataSource={fields} columns={fieldColumns} rowKey="id"/>
</Tabs.TabPane>

<Tabs.TabPane tab="Thông tin văn bằng" key="3">
<Form form={diplomaForm} layout="vertical" onFinish={addDiploma}>
<Row gutter={24}>
<Col span={12}><Form.Item name="soHieu" label="Số hiệu" rules={[{required:true}]}><Input/></Form.Item></Col>
<Col span={12}><Form.Item name="msv" label="MSV" rules={[{required:true}]}><Input/></Form.Item></Col>
<Col span={12}><Form.Item name="hoTen" label="Họ tên" rules={[{required:true}]}><Input/></Form.Item></Col>
<Col span={12}><Form.Item name="ngaySinh" label="Ngày sinh" rules={[{required:true}]}><DatePicker style={{width:"100%"}}/></Form.Item></Col>
<Col span={12}><Form.Item name="decisionId" label="Quyết định" rules={[{required:true}]}>
<Select>{decisions.map(d=>(<Option key={d.id} value={d.id}>{d.soQD}</Option>))}</Select>
</Form.Item></Col>

{fields.map(f=>(
<Col span={12} key={f.id}>
<Form.Item name={f.name} label={f.label} rules={[{required:true}]}>
{f.type==="date"?<DatePicker style={{width:"100%"}}/>:<Input type={f.type==="number"?"number":"text"}/>}
</Form.Item>
</Col>
))}

</Row>
<Button type="primary" htmlType="submit" block>Thêm văn bằng</Button>
</Form>
<Table dataSource={diplomas} columns={diplomaColumns} rowKey="id"/>
</Tabs.TabPane>

<Tabs.TabPane tab="Tra cứu" key="4">
<Form form={searchForm} layout="inline" onFinish={searchDiploma}>
<Form.Item name="soHieu"><Input placeholder="Số hiệu"/></Form.Item>
<Form.Item name="soVaoSo"><Input placeholder="Số vào sổ"/></Form.Item>
<Form.Item name="msv"><Input placeholder="MSV"/></Form.Item>
<Form.Item name="hoTen"><Input placeholder="Họ tên"/></Form.Item>
<Form.Item name="ngaySinh"><DatePicker/></Form.Item>
<Button type="primary" htmlType="submit">Tìm kiếm</Button>
</Form>
<Table dataSource={searchResult} columns={diplomaColumns} rowKey="id"/>
</Tabs.TabPane>

</Tabs>
</Content>
</Layout>
);
};

export default App;