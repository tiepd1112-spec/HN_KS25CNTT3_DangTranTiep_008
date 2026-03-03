let listPokesmon = [
    {id: P001, name: Pikachu, type: Electric, level: 99, hp: 87},
    {id: P002, name: Charmander, type: Fire, level: 87, hp: 76},
    {id: P003, name: Magicfrog, type: Walter, level: 76, hp: 88},
    {id: P004, name: Fashbird, type: Grass, level:96, hp: 23 }
];

const addPokemon = () => {
    let newId = prompt("Nhập id:");
    if(newId == id) {
        console.log("ID đã tồn tại, vui lòng chọn ID khác")
    };
   let newName = prompt("Nhập name:");
   if(newName.toUpperCase == name.toUpperCase) {
    console.log("Tên Pokemon đã có trong đội");
   };
   let newLevel = +prompt("Nhập cấp độ:");
   if(newLevel < 0 || newLevel > 100) {
    console.log("Cấp độ phải là số nguyên từ 1-100");
   };
   let newHp = +prompt("Nhập hp:");
   if(newHp < 0) {
    console.log("HP phải là số và lớn hơn 0");
   };
   typeClasses = ["Electric","Fire","Water","Grass","Psychic","Normal"];
   let newType = prompt("Nhập hệ:");
   if(newType !== type.typeClasses ) {
    console.log("Hệ không hợp lệ phải là các giá trị:'Electric','Fire','Water','Grass','Psychic','Normal'");
   };
   newPokemon = {
    id: newId,
    name: newName,
    level: newLevel,
    hp: newHp,
    type: newType
   };
   listPokesmon.push(newPokemon);
};

const removedPokemon = () => {
    let removedName = prompt("Nhập tên pokemon bạn muốn xóa:");
    for(i = 0 ; i < listPokesmon.length ; i++) {
        if(removedName.toUpperCase === listPokesmon.name[i].toUpperCase) {
       let choice = prompt("Bạn có chắc chắn  muốn xóa hay không(Yes/No):");
       if( choice === "Yes") {
        console.log(`Đã xóa Pokemon ${removedName} thành công! `);
        break;
       }else if( choice = "No") {
        console.log("Đã hủy thao tác xóa");
        break;
       }else {
        alert(`Xin vui lòng chỉ nhập Yes/No!!!`);
       };

    } else {
        alert(`Pokemon ${removedName} không có trong đội`);
    };

};
};

const displaylistPokemon = () => {
    let listPokemon = listPokesmon.forEach(
  console.log(`id: ${listPokesmon.id} | name: ${listPokesmon.name} | type: ${listPokesmon.type} | level: ${listPokesmon.level} | hp: ${listPokesmon.hp}`)
)
};

const totalPowerPokemon = () => {
    let totalLevel = listPokesmon.reduce((level) => sum += listPokesmon.level ,0);
    let totalHP = listPokesmon.reduce((hp) => sum += listPokesmon.hp ,0);
    console.log(`Tổng sức mạnh đội hình hiện tại: Tổng level:${totalLevel} Tổng HP: ${totalHP}`);
};

const pokemonByType = () => {
    typeClasses = ["Electric","Fire","Water","Grass","Psychic","Normal"];
   let newType = prompt("Nhập hệ:");
   if(newType !== type.typeClasses ) {
    console.log("Hệ không hợp lệ phải là các giá trị:'Electric','Fire','Water','Grass','Psychic','Normal'");
   }else {
    let sameType = listPokesmon.filter((type) => newType.toUpperCase === listPokesmon.type.toUpperCase );
    if(sameType) {
        console.log(sameType);
    }else {
        console.log(`Hiện tại đội chưa có Pokemon hệ: ${newType}`);
    };
   };

};
let choice;
do {
    choice = +prompt(`
    1.Thêm pokemon
    2.Xóa pokemon
    3.Hiển thị danh sách đội hình
    4.Cập nhật thông tin Pokemon
    5.Tìm Pokemon
    6.Lọc Pokemon theo hệ
    7.Tính tổng sức mạnh đội hình
    8.Sắp xếp đội hình theo cấp độ
    9.Kiểm tra độ cân bằng đội hình theo hệ
    `);
    switch (choice) {
        case 1:
            addPokemon(listPokesmon);
            break;
        case 2:
            removedPokemon(listPokesmon);
            break;
        case 3:
            displaylistPokemon(listPokesmon);
            break;
        case 4:
            break;
        case 5:
            break;
        case 6:
            pokemonByType(listPokesmon);
            break;
        case 7:
            totalPowerPokemon(listPokesmon);
            break;
        case 8:
            break;
        case 9:
            break;
        default:
            alert("Xin vui lòng nhập lại từ(0-9):");
            break;
    };
} while(choice !== 0);