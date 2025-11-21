const user = {
  name: "Sansa",
  imgURL: "https://i.imgur.com/yXOvdOSs.jpg",
  imgSize: 200,
  imgRadius: 100,

};
export default function profile() {
  const Profile = [{
    data: 'Age :25', id: 1},
    {data: 'b.tect IT',id: 2},
    {data: '2023-2027',id: 3},
  ];
  const profileList = Profile.map(p =>
    <li key={p.id}>
      {p.data}
    </li>
  )
  return (
    <>
      <h1>{user.name}</h1>
      <img
        className="Avater"
        src={user.imgURL}
        alt={"photo of " + user.name}
        style={{
          width: user.imgSize,
          height: user.imgSize,
          borderRadius: user.imgRadius,
        }}
      />
      <p>profile info</p>
      <ul>{profileList}</ul>
    </>
  );
}
