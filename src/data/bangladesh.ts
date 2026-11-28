export interface DivisionData {
  name: string;
  nameBn: string;
  districts: {
    name: string;
    upazilas: string[];
  }[];
}

export const BANGLADESH_DIVISIONS: DivisionData[] = [
  {
    name: 'Dhaka',
    nameBn: 'ঢাকা',
    districts: [
      { name: 'Dhaka', upazilas: ['Banani', 'Gulshan', 'Dhanmondi', 'Uttara', 'Mirpur', 'Mohammadpur', 'Motijheel', 'Wari / Old Dhaka', 'Badda', 'Bashundhara R/A', 'Keraniganj', 'Savar'] },
      { name: 'Faridpur', upazilas: ['Faridpur Sadar', 'Boalmari', 'Alfadanga', 'Bhanga', 'Madhukhali'] },
      { name: 'Gazipur', upazilas: ['Gazipur Sadar', 'Tongi', 'Kaliakair', 'Kaliganj', 'Kapasia', 'Sreepur'] },
      { name: 'Gopalganj', upazilas: ['Gopalganj Sadar', 'Kashiani', 'Kotalipara', 'Muksudpur', 'Tungipara'] },
      { name: 'Kishoreganj', upazilas: ['Kishoreganj Sadar', 'Bhairab', 'Bajitpur', 'Karimganj', 'Kuliarchar'] },
      { name: 'Madaripur', upazilas: ['Madaripur Sadar', 'Kalkini', 'Rajoir', 'Shibchar'] },
      { name: 'Manikganj', upazilas: ['Manikganj Sadar', 'Singair', 'Saturia', 'Ghior'] },
      { name: 'Munshiganj', upazilas: ['Munshiganj Sadar', 'Sreenagar', 'Sirajdikhan', 'Louhajang'] },
      { name: 'Narayanganj', upazilas: ['Narayanganj Sadar', 'Sonargaon', 'Rupganj', 'Bandar', 'Araihazar'] },
      { name: 'Narsingdi', upazilas: ['Narsingdi Sadar', 'Madhabdi', 'Palash', 'Raipura', 'Shibpur'] },
      { name: 'Rajbari', upazilas: ['Rajbari Sadar', 'Pangsha', 'Goalanda', 'Baliakandi'] },
      { name: 'Shariatpur', upazilas: ['Shariatpur Sadar', 'Naria', 'Zajira', 'Damudya'] },
      { name: 'Tangail', upazilas: ['Tangail Sadar', 'Delduar (Pathrail)', 'Kalihati', 'Mirzapur', 'Sakhipur'] },
    ],
  },
  {
    name: 'Chattogram',
    nameBn: 'চট্টগ্রাম',
    districts: [
      { name: 'Chattogram', upazilas: ['Nasirabad', 'GEC Circle', 'Agrabad', 'Panchlaish', 'Halishahar', 'Khulshi', 'Patenga', 'Sitakunda'] },
      { name: 'Bandarban', upazilas: ['Bandarban Sadar', 'Thanchi', 'Lama', 'Ruma'] },
      { name: 'Brahmanbaria', upazilas: ['Brahmanbaria Sadar', 'Ashuganj', 'Kasba', 'Nabinagar'] },
      { name: 'Chandpur', upazilas: ['Chandpur Sadar', 'Hajiganj', 'Matlab North', 'Shahrasti'] },
      { name: 'Cox\'s Bazar', upazilas: ['Cox\'s Bazar Sadar', 'Chakaria', 'Ramu', 'Teknaf', 'Ukhiya'] },
      { name: 'Cumilla', upazilas: ['Cumilla Sadar', 'Kandirpar', 'Daudkandi', 'Chandina', 'Laksam'] },
      { name: 'Feni', upazilas: ['Feni Sadar', 'Chhagalnaiya', 'Daganbhuiyan', 'Parshuram'] },
      { name: 'Khagrachhari', upazilas: ['Khagrachhari Sadar', 'Dighinala', 'Matiranga', 'Ramgarh'] },
      { name: 'Lakshmipur', upazilas: ['Lakshmipur Sadar', 'Raipur', 'Ramganj', 'Ramgati'] },
      { name: 'Noakhali', upazilas: ['Noakhali Sadar (Maijdee)', 'Begumganj', 'Chatkhil', 'Companiganj'] },
      { name: 'Rangamati', upazilas: ['Rangamati Sadar', 'Kaptai', 'Baghaichhari', 'Naniarchar'] },
    ],
  },
  {
    name: 'Rajshahi',
    nameBn: 'রাজশাহী',
    districts: [
      { name: 'Rajshahi', upazilas: ['Boalia', 'Shah Makhdum', 'Motihar', 'Rajpara', 'Paba', 'Godagari'] },
      { name: 'Bogura', upazilas: ['Bogura Sadar', 'Sherpur', 'Shibganj', 'Sariakandi'] },
      { name: 'Chapainawabganj', upazilas: ['Chapainawabganj Sadar', 'Shibganj', 'Gomastapur', 'Nachole'] },
      { name: 'Joypurhat', upazilas: ['Joypurhat Sadar', 'Akkelpur', 'Kalai', 'Panchbibi'] },
      { name: 'Naogaon', upazilas: ['Naogaon Sadar', 'Atrai', 'Mohadevpur', 'Patnitala'] },
      { name: 'Natore', upazilas: ['Natore Sadar', 'Baraigram', 'Gurudaspur', 'Singra'] },
      { name: 'Pabna', upazilas: ['Pabna Sadar', 'Ishwardi', 'Bera', 'Santhia'] },
      { name: 'Sirajganj', upazilas: ['Sirajganj Sadar', 'Shahjadpur', 'Ullapara', 'Belkuchi'] },
    ],
  },
  {
    name: 'Khulna',
    nameBn: 'খুলনা',
    districts: [
      { name: 'Khulna', upazilas: ['Sonadanga', 'Khalishpur', 'Daulatpur', 'Khan Jahan Ali', 'Dumuria'] },
      { name: 'Bagerhat', upazilas: ['Bagerhat Sadar', 'Mongla', 'Fakirhat', 'Morrelganj'] },
      { name: 'Chuadanga', upazilas: ['Chuadanga Sadar', 'Alamdanga', 'Damurhuda', 'Jibannagar'] },
      { name: 'Jashore', upazilas: ['Jashore Sadar', 'Benapole', 'Abhaynagar', 'Jhikargachha'] },
      { name: 'Jhenaidah', upazilas: ['Jhenaidah Sadar', 'Kaliganj', 'Kotchandpur', 'Shailkupa'] },
      { name: 'Kushtia', upazilas: ['Kushtia Sadar', 'Kumarkhali', 'Bheramara', 'Mirpur'] },
      { name: 'Magura', upazilas: ['Magura Sadar', 'Mohammadpur', 'Shalikha', 'Sreepur'] },
      { name: 'Meherpur', upazilas: ['Meherpur Sadar', 'Gangni', 'Mujibnagar'] },
      { name: 'Narail', upazilas: ['Narail Sadar', 'Kalia', 'Lohagara'] },
      { name: 'Satkhira', upazilas: ['Satkhira Sadar', 'Tala', 'Kaliganj', 'Shyamnagar'] },
    ],
  },
  {
    name: 'Sylhet',
    nameBn: 'সিলেট',
    districts: [
      { name: 'Sylhet', upazilas: ['Zindabazar', 'Amberkhana', 'Shahjalal Upashahar', 'Beanibazar', 'Golapganj'] },
      { name: 'Habiganj', upazilas: ['Habiganj Sadar', 'Bahubal', 'Chunarughat', 'Madhabpur'] },
      { name: 'Moulvibazar', upazilas: ['Moulvibazar Sadar', 'Sreemangal', 'Kulaura', 'Kamalganj'] },
      { name: 'Sunamganj', upazilas: ['Sunamganj Sadar', 'Chhatak', 'Jagannathpur', 'Tahirpur'] },
    ],
  },
  {
    name: 'Barishal',
    nameBn: 'বরিশাল',
    districts: [
      { name: 'Barishal', upazilas: ['Barishal Sadar', 'Bakerganj', 'Banaripara', 'Gournadi'] },
      { name: 'Barguna', upazilas: ['Barguna Sadar', 'Amtali', 'Patharghata', 'Betagi'] },
      { name: 'Bhola', upazilas: ['Bhola Sadar', 'Char Fasson', 'Lalmohan', 'Borhanuddin'] },
      { name: 'Jhalokati', upazilas: ['Jhalokati Sadar', 'Kathalia', 'Nalchity', 'Rajapur'] },
      { name: 'Patuakhali', upazilas: ['Patuakhali Sadar', 'Kalapara (Kuakata)', 'Galachipa', 'Bauphal'] },
      { name: 'Pirojpur', upazilas: ['Pirojpur Sadar', 'Mathbaria', 'Bhandaria', 'Swarupkati'] },
    ],
  },
  {
    name: 'Rangpur',
    nameBn: 'রংপুর',
    districts: [
      { name: 'Rangpur', upazilas: ['Rangpur Sadar', 'Badarganj', 'Mithapukur', 'Pirganj'] },
      { name: 'Dinajpur', upazilas: ['Dinajpur Sadar', 'Birganj', 'Parbatipur', 'Phulbari'] },
      { name: 'Gaibandha', upazilas: ['Gaibandha Sadar', 'Gobindaganj', 'Palashbari', 'Sundarganj'] },
      { name: 'Kurigram', upazilas: ['Kurigram Sadar', 'Nageshwari', 'Ulipur', 'Chilmari'] },
      { name: 'Lalmonirhat', upazilas: ['Lalmonirhat Sadar', 'Hatibandha', 'Kaliganj', 'Patgram'] },
      { name: 'Nilphamari', upazilas: ['Nilphamari Sadar', 'Saidpur', 'Domar', 'Jaldhaka'] },
      { name: 'Panchagarh', upazilas: ['Panchagarh Sadar', 'Tetulia', 'Boda', 'Debiganj'] },
      { name: 'Thakurgaon', upazilas: ['Thakurgaon Sadar', 'Baliadangi', 'Pirganj', 'Ranisankail'] },
    ],
  },
  {
    name: 'Mymensingh',
    nameBn: 'ময়মনসিংহ',
    districts: [
      { name: 'Mymensingh', upazilas: ['Mymensingh Sadar', 'Bhaluka', 'Gaffargaon', 'Muktagachha', 'Trishal'] },
      { name: 'Jamalpur', upazilas: ['Jamalpur Sadar', 'Dewanganj', 'Islampur', 'Sarishabari'] },
      { name: 'Netrokona', upazilas: ['Netrokona Sadar', 'Durgapur', 'Kendua', 'Mohanganj'] },
      { name: 'Sherpur', upazilas: ['Sherpur Sadar', 'Nalitabari', 'Nakla', 'Sreebardi'] },
    ],
  },
];

export const ALL_DISTRICTS = BANGLADESH_DIVISIONS.flatMap((d) =>
  d.districts.map((dist) => ({
    division: d.name,
    district: dist.name,
    upazilas: dist.upazilas,
  }))
);
