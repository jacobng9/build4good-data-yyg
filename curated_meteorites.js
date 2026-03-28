const curatedMeteorites = [
  {
    "name": "Hoba",
    "mass": 60000000.0,
    "year": "1920",
    "lat": -19.58333,
    "lng": 17.91667,
    "type": "Iron, IVB",
    "status": "Found"
  },
  {
    "name": "Cape York",
    "mass": 58200000.0,
    "year": "1818",
    "lat": 76.13333,
    "lng": -64.93333,
    "type": "Iron, IIIAB",
    "status": "Found"
  },
  {
    "name": "Campo del Cielo",
    "mass": 50000000.0,
    "year": "1575",
    "lat": -27.46667,
    "lng": -60.58333,
    "type": "Iron, IAB-MG",
    "status": "Found"
  },
  {
    "name": "Canyon Diablo",
    "mass": 30000000.0,
    "year": "1891",
    "lat": 35.05,
    "lng": -111.03333,
    "type": "Iron, IAB-MG",
    "status": "Found"
  },
  {
    "name": "Armanty",
    "mass": 28000000.0,
    "year": "1898",
    "lat": 47.0,
    "lng": 88.0,
    "type": "Iron, IIIE",
    "status": "Found"
  },
  {
    "name": "Gibeon",
    "mass": 26000000.0,
    "year": "1836",
    "lat": -25.5,
    "lng": 18.0,
    "type": "Iron, IVA",
    "status": "Found"
  },
  {
    "name": "Chupaderos",
    "mass": 24300000.0,
    "year": "1852",
    "lat": 27.0,
    "lng": -105.1,
    "type": "Iron, IIIAB",
    "status": "Found"
  },
  {
    "name": "Mundrabilla",
    "mass": 24000000.0,
    "year": "1911",
    "lat": -30.78333,
    "lng": 127.55,
    "type": "Iron, IAB-ung",
    "status": "Found"
  },
  {
    "name": "Sikhote-Alin",
    "mass": 23000000.0,
    "year": "1947",
    "lat": 46.16,
    "lng": 134.65333,
    "type": "Iron, IIAB",
    "status": "Fell"
  },
  {
    "name": "Bacubirito",
    "mass": 22000000.0,
    "year": "1863",
    "lat": 26.2,
    "lng": -107.83333,
    "type": "Iron, ungrouped",
    "status": "Found"
  },
  {
    "name": "Mbosi",
    "mass": 16000000.0,
    "year": "1930",
    "lat": -9.11667,
    "lng": 33.06667,
    "type": "Iron, ungrouped",
    "status": "Found"
  },
  {
    "name": "Willamette",
    "mass": 15500000.0,
    "year": "1902",
    "lat": 45.36667,
    "lng": -122.58333,
    "type": "Iron, IIIAB",
    "status": "Found"
  },
  {
    "name": "Morito",
    "mass": 10100000.0,
    "year": "1600",
    "lat": 27.05,
    "lng": -105.43333,
    "type": "Iron, IIIAB",
    "status": "Found"
  },
  {
    "name": "Nantan",
    "mass": 9500000.0,
    "year": "1958",
    "lat": 25.1,
    "lng": 107.7,
    "type": "Iron, IAB-MG",
    "status": "Found"
  },
  {
    "name": "Cranbourne",
    "mass": 8600000.0,
    "year": "1854",
    "lat": -38.1,
    "lng": 145.3,
    "type": "Iron, IAB-MG",
    "status": "Found"
  },
  {
    "name": "Santa Catharina",
    "mass": 7000000.0,
    "year": "1875",
    "lat": -26.21667,
    "lng": -48.6,
    "type": "Iron, IAB-ung",
    "status": "Found"
  },
  {
    "name": "Bendeg\u00f3",
    "mass": 5360000.0,
    "year": "1784",
    "lat": -10.11667,
    "lng": -39.2,
    "type": "Iron, IC",
    "status": "Found"
  },
  {
    "name": "Brenham",
    "mass": 4300000.0,
    "year": "1882",
    "lat": 37.5825,
    "lng": -99.16361,
    "type": "Pallasite, PMG-an",
    "status": "Found"
  },
  {
    "name": "Jilin",
    "mass": 4000000.0,
    "year": "1976",
    "lat": 44.05,
    "lng": 126.16667,
    "type": "H5",
    "status": "Fell"
  },
  {
    "name": "Vaca Muerta",
    "mass": 3828000.0,
    "year": "1861",
    "lat": -25.75,
    "lng": -70.5,
    "type": "Mesosiderite-A1",
    "status": "Found"
  },
  {
    "name": "Youndegin",
    "mass": 3800000.0,
    "year": "1884",
    "lat": -32.1,
    "lng": 117.71667,
    "type": "Iron, IAB-MG",
    "status": "Found"
  },
  {
    "name": "Al Haggounia 001",
    "mass": 3000000.0,
    "year": "2006",
    "lat": 27.5,
    "lng": -12.5,
    "type": "Aubrite",
    "status": "Found"
  },
  {
    "name": "Toluca",
    "mass": 3000000.0,
    "year": "1776",
    "lat": 19.56667,
    "lng": -99.56667,
    "type": "Iron, IAB-sLL",
    "status": "Found"
  },
  {
    "name": "Xifu",
    "mass": 3000000.0,
    "year": "2004",
    "lat": 36.3,
    "lng": 120.48333,
    "type": "Iron, IAB complex",
    "status": "Found"
  },
  {
    "name": "Yingde",
    "mass": 3000000.0,
    "year": "1964",
    "lat": 24.2,
    "lng": 113.4,
    "type": "Iron, IVA",
    "status": "Found"
  },
  {
    "name": "Old Woman",
    "mass": 2753000.0,
    "year": "1976",
    "lat": 34.46667,
    "lng": -115.23333,
    "type": "Iron, IIAB",
    "status": "Found"
  },
  {
    "name": "Wabar",
    "mass": 2550000.0,
    "year": "1863",
    "lat": 21.49972,
    "lng": 50.47222,
    "type": "Iron, IIIAB",
    "status": "Found"
  },
  {
    "name": "Huckitta",
    "mass": 2300000.0,
    "year": "1924",
    "lat": -22.36667,
    "lng": 135.76667,
    "type": "Pallasite, PMG-an",
    "status": "Found"
  },
  {
    "name": "Navajo",
    "mass": 2184000.0,
    "year": "1921",
    "lat": 35.33333,
    "lng": -109.5,
    "type": "Iron, IIAB",
    "status": "Found"
  },
  {
    "name": "Coahuila",
    "mass": 2100000.0,
    "year": "1837",
    "lat": 28.7,
    "lng": -102.73333,
    "type": "Iron, IIAB",
    "status": "Found"
  },
  {
    "name": "Allende",
    "mass": 2000000.0,
    "year": "1969",
    "lat": 26.96667,
    "lng": -105.31667,
    "type": "CV3",
    "status": "Fell"
  },
  {
    "name": "Campinorte",
    "mass": 2000000.0,
    "year": "1992",
    "lat": -14.258,
    "lng": -49.15917,
    "type": "Iron, ungrouped",
    "status": "Found"
  },
  {
    "name": "Henbury",
    "mass": 2000000.0,
    "year": "1931",
    "lat": -24.56667,
    "lng": 133.16667,
    "type": "Iron, IIIAB",
    "status": "Found"
  },
  {
    "name": "Zhaoping",
    "mass": 2000000.0,
    "year": "1983",
    "lat": 24.23333,
    "lng": 111.18333,
    "type": "Iron, IAB complex",
    "status": "Found"
  },
  {
    "name": "Santa Luzia",
    "mass": 1918000.0,
    "year": "1921",
    "lat": -16.26667,
    "lng": -47.95,
    "type": "Iron, IIAB",
    "status": "Found"
  },
  {
    "name": "Ghubara",
    "mass": 1750000.0,
    "year": "1954",
    "lat": 19.22778,
    "lng": 56.14278,
    "type": "L5",
    "status": "Found"
  },
  {
    "name": "Gebel Kamil",
    "mass": 1600000.0,
    "year": "2009",
    "lat": 22.01833,
    "lng": 26.08778,
    "type": "Iron, ungrouped",
    "status": "Found"
  },
  {
    "name": "Odessa (iron)",
    "mass": 1600000.0,
    "year": "1922",
    "lat": 31.71667,
    "lng": -102.4,
    "type": "Iron, IAB-MG",
    "status": "Found"
  },
  {
    "name": "Casas Grandes",
    "mass": 1545000.0,
    "year": "1867",
    "lat": 30.4,
    "lng": -107.8,
    "type": "Iron, IIIAB",
    "status": "Found"
  },
  {
    "name": "Bitburg",
    "mass": 1500000.0,
    "year": "1805",
    "lat": 49.96667,
    "lng": 6.53333,
    "type": "Iron, IAB complex",
    "status": "Found"
  },
  {
    "name": "Quinn Canyon",
    "mass": 1450000.0,
    "year": "1908",
    "lat": 38.08333,
    "lng": -115.53333,
    "type": "Iron, IIIAB",
    "status": "Found"
  },
  {
    "name": "Charcas",
    "mass": 1400000.0,
    "year": "1804",
    "lat": 23.08333,
    "lng": -101.01667,
    "type": "Iron, IIIAB",
    "status": "Found"
  },
  {
    "name": "Santa Apolonia",
    "mass": 1316000.0,
    "year": "1872",
    "lat": 19.21667,
    "lng": -98.3,
    "type": "Iron, IIIAB",
    "status": "Found"
  },
  {
    "name": "Tsarev",
    "mass": 1225300.0,
    "year": "1968",
    "lat": 48.7,
    "lng": 45.7,
    "type": "L5",
    "status": "Found"
  },
  {
    "name": "Alkhamasin",
    "mass": 1200000.0,
    "year": "1973",
    "lat": 20.6,
    "lng": 44.88333,
    "type": "Iron, IIAB",
    "status": "Found"
  },
  {
    "name": "Kouga Mountains",
    "mass": 1173000.0,
    "year": "1903",
    "lat": -33.61667,
    "lng": 24.0,
    "type": "Iron, IIIAB",
    "status": "Found"
  },
  {
    "name": "Goose Lake",
    "mass": 1169500.0,
    "year": "1938",
    "lat": 41.98,
    "lng": -120.54167,
    "type": "Iron, IAB-sLL",
    "status": "Found"
  },
  {
    "name": "Murnpeowie",
    "mass": 1143000.0,
    "year": "1909",
    "lat": -29.58333,
    "lng": 139.9,
    "type": "Iron, IC",
    "status": "Found"
  },
  {
    "name": "Kunya-Urgench",
    "mass": 1100000.0,
    "year": "1998",
    "lat": 42.25,
    "lng": 59.2,
    "type": "H5",
    "status": "Fell"
  },
  {
    "name": "Norton County",
    "mass": 1100000.0,
    "year": "1948",
    "lat": 39.68333,
    "lng": -99.86667,
    "type": "Aubrite",
    "status": "Fell"
  },
  {
    "name": "Fukang",
    "mass": 1003000.0,
    "year": "2000",
    "lat": 44.43333,
    "lng": 87.63333,
    "type": "Pallasite, PMG",
    "status": "Found"
  },
  {
    "name": "Bilibino",
    "mass": 1000000.0,
    "year": "1981",
    "lat": 67.3,
    "lng": 160.8,
    "type": "Iron, IIAB",
    "status": "Found"
  },
  {
    "name": "Zacatecas (1792)",
    "mass": 1000000.0,
    "year": "1792",
    "lat": 22.81667,
    "lng": -102.56667,
    "type": "Iron, ungrouped",
    "status": "Found"
  },
  {
    "name": "Los Sauces",
    "mass": 997000.0,
    "year": "1937",
    "lat": -29.41667,
    "lng": -66.85,
    "type": "Iron",
    "status": "Found"
  },
  {
    "name": "Tucson",
    "mass": 975000.0,
    "year": "1850",
    "lat": 31.85,
    "lng": -110.96667,
    "type": "Iron, ungrouped",
    "status": "Found"
  },
  {
    "name": "Cosby's Creek",
    "mass": 960000.0,
    "year": "1837",
    "lat": 35.78333,
    "lng": -83.25,
    "type": "Iron, IAB-MG",
    "status": "Found"
  },
  {
    "name": "Imilac",
    "mass": 920000.0,
    "year": "1822",
    "lat": -24.20333,
    "lng": -68.80667,
    "type": "Pallasite, PMG",
    "status": "Found"
  },
  {
    "name": "Zhigansk",
    "mass": 900000.0,
    "year": "1966",
    "lat": 68.0,
    "lng": 128.3,
    "type": "Iron, IIIAB",
    "status": "Found"
  },
  {
    "name": "Bondoc",
    "mass": 888600.0,
    "year": "1956",
    "lat": 13.51667,
    "lng": 122.45,
    "type": "Mesosiderite-B4",
    "status": "Found"
  },
  {
    "name": "Santa Rosa",
    "mass": 825000.0,
    "year": "1810",
    "lat": 5.91667,
    "lng": -73.0,
    "type": "Iron, IC",
    "status": "Found"
  },
  {
    "name": "Brahin",
    "mass": 823000.0,
    "year": "1810",
    "lat": 52.5,
    "lng": 30.33333,
    "type": "Pallasite, PMG",
    "status": "Found"
  },
  {
    "name": "Red River",
    "mass": 800000.0,
    "year": "1808",
    "lat": 32.0,
    "lng": -95.0,
    "type": "Iron, IIIAB",
    "status": "Found"
  },
  {
    "name": "Sardis",
    "mass": 800000.0,
    "year": "1940",
    "lat": 32.94889,
    "lng": -81.865,
    "type": "Iron, IAB complex",
    "status": "Found"
  },
  {
    "name": "Wolf Creek",
    "mass": 760000.0,
    "year": "1947",
    "lat": -19.3,
    "lng": 127.76667,
    "type": "Iron, IIIAB",
    "status": "Found"
  },
  {
    "name": "Esquel",
    "mass": 755000.0,
    "year": "1951",
    "lat": -42.9,
    "lng": -71.33333,
    "type": "Pallasite, PMG",
    "status": "Found"
  },
  {
    "name": "Gladstone (iron)",
    "mass": 736600.0,
    "year": "1915",
    "lat": -23.9,
    "lng": 151.3,
    "type": "Iron, IAB-MG",
    "status": "Found"
  },
  {
    "name": "Mount Dooling",
    "mass": 734000.0,
    "year": "1909",
    "lat": -29.45,
    "lng": 119.71667,
    "type": "Iron, IC",
    "status": "Found"
  },
  {
    "name": "Krasnojarsk",
    "mass": 700000.0,
    "year": "1749",
    "lat": 54.9,
    "lng": 91.8,
    "type": "Pallasite, PMG-an",
    "status": "Found"
  },
  {
    "name": "Plainview (1917)",
    "mass": 700000.0,
    "year": "1917",
    "lat": 34.11667,
    "lng": -101.78333,
    "type": "H5",
    "status": "Found"
  },
  {
    "name": "Davis Mountains",
    "mass": 689000.0,
    "year": "1903",
    "lat": 30.75,
    "lng": -104.25,
    "type": "Iron, IIIAB",
    "status": "Found"
  },
  {
    "name": "Arispe",
    "mass": 683000.0,
    "year": "1896",
    "lat": 30.33333,
    "lng": -109.98333,
    "type": "Iron, IC",
    "status": "Found"
  },
  {
    "name": "Zerhamra",
    "mass": 630000.0,
    "year": "1967",
    "lat": 29.85861,
    "lng": -2.645,
    "type": "Iron, IIIAB-an",
    "status": "Found"
  },
  {
    "name": "Itapuranga",
    "mass": 628000.0,
    "year": "Unknown",
    "lat": -15.58333,
    "lng": -50.15,
    "type": "Iron, IAB-MG",
    "status": "Found"
  },
  {
    "name": "La Caille",
    "mass": 626000.0,
    "year": "1828",
    "lat": 43.73333,
    "lng": 6.78333,
    "type": "Iron, ungrouped",
    "status": "Found"
  },
  {
    "name": "Jianshi",
    "mass": 600000.0,
    "year": "1890",
    "lat": 30.80833,
    "lng": 109.5,
    "type": "Iron, IIIAB",
    "status": "Fell"
  },
  {
    "name": "Adzhi-Bogdo (iron)",
    "mass": 582000.0,
    "year": "1952",
    "lat": 44.86667,
    "lng": 95.41667,
    "type": "Iron, IAB complex",
    "status": "Found"
  },
  {
    "name": "Long Island",
    "mass": 564000.0,
    "year": "1891",
    "lat": 39.93333,
    "lng": -99.6,
    "type": "L6",
    "status": "Found"
  },
  {
    "name": "Jiddat al Harasis 073",
    "mass": 550000.0,
    "year": "2002",
    "lat": 19.7,
    "lng": 55.73333,
    "type": "L6",
    "status": "Found"
  },
  {
    "name": "Rateldraai",
    "mass": 549000.0,
    "year": "1909",
    "lat": -28.83333,
    "lng": 21.13333,
    "type": "Iron, IIIAB",
    "status": "Found"
  },
  {
    "name": "Drum Mountains",
    "mass": 529000.0,
    "year": "1944",
    "lat": 39.5,
    "lng": -112.9,
    "type": "Iron, IIIAB",
    "status": "Found"
  },
  {
    "name": "Grant",
    "mass": 525000.0,
    "year": "1929",
    "lat": 35.16667,
    "lng": -107.88333,
    "type": "Iron, IIIAB",
    "status": "Found"
  },
  {
    "name": "Tamentit",
    "mass": 510000.0,
    "year": "1864",
    "lat": 27.71667,
    "lng": -0.25,
    "type": "Iron, IIIAB",
    "status": "Found"
  },
  {
    "name": "Trenton",
    "mass": 505000.0,
    "year": "1858",
    "lat": 43.36667,
    "lng": -88.13333,
    "type": "Iron, IIIAB",
    "status": "Found"
  },
  {
    "name": "Haig",
    "mass": 503000.0,
    "year": "1951",
    "lat": -31.38333,
    "lng": 125.63333,
    "type": "Iron, IIIAB",
    "status": "Found"
  },
  {
    "name": "Knyahinya",
    "mass": 500000.0,
    "year": "1866",
    "lat": 48.9,
    "lng": 22.4,
    "type": "L/LL5",
    "status": "Fell"
  },
  {
    "name": "Ochansk",
    "mass": 500000.0,
    "year": "1887",
    "lat": 57.78333,
    "lng": 55.26667,
    "type": "H4",
    "status": "Fell"
  },
  {
    "name": "Boxhole",
    "mass": 500000.0,
    "year": "1937",
    "lat": -22.61667,
    "lng": 135.2,
    "type": "Iron, IIIAB",
    "status": "Found"
  },
  {
    "name": "El Timbu",
    "mass": 500000.0,
    "year": "1942",
    "lat": -33.11667,
    "lng": -60.96667,
    "type": "Iron",
    "status": "Found"
  },
  {
    "name": "Prambanan",
    "mass": 500000.0,
    "year": "1797",
    "lat": -7.56667,
    "lng": 110.83333,
    "type": "Iron, ungrouped",
    "status": "Found"
  },
  {
    "name": "Wildara",
    "mass": 500000.0,
    "year": "1968",
    "lat": -28.23333,
    "lng": 120.85,
    "type": "H5",
    "status": "Found"
  },
  {
    "name": "Jepara",
    "mass": 499500.0,
    "year": "2008",
    "lat": -6.6,
    "lng": 110.73333,
    "type": "Pallasite, PMG",
    "status": "Found"
  },
  {
    "name": "Saint-Aubin",
    "mass": 472000.0,
    "year": "1968",
    "lat": 48.48333,
    "lng": 3.58333,
    "type": "Iron, IIIAB",
    "status": "Found"
  },
  {
    "name": "Carbo",
    "mass": 454000.0,
    "year": "1923",
    "lat": 29.66667,
    "lng": -111.5,
    "type": "Iron, IID",
    "status": "Found"
  },
  {
    "name": "Etter",
    "mass": 450000.0,
    "year": "1965",
    "lat": 35.98333,
    "lng": -101.9,
    "type": "L5",
    "status": "Found"
  },
  {
    "name": "Sayh al Uhaymir 001",
    "mass": 450000.0,
    "year": "2000",
    "lat": 20.51667,
    "lng": 56.66667,
    "type": "L5",
    "status": "Found"
  },
  {
    "name": "Wallapai",
    "mass": 430000.0,
    "year": "1927",
    "lat": 35.8,
    "lng": -113.7,
    "type": "Iron, IID",
    "status": "Found"
  },
  {
    "name": "Yanhuitlan",
    "mass": 421000.0,
    "year": "1825",
    "lat": 17.53333,
    "lng": -97.35,
    "type": "Iron, IVA",
    "status": "Found"
  },
  {
    "name": "Paragould",
    "mass": 408000.0,
    "year": "1930",
    "lat": 36.06667,
    "lng": -90.5,
    "type": "LL5",
    "status": "Fell"
  },
  {
    "name": "Augustinovka",
    "mass": 400000.0,
    "year": "1890",
    "lat": 48.06667,
    "lng": 35.08333,
    "type": "Iron, IIIAB",
    "status": "Found"
  },
  {
    "name": "Pei Xian",
    "mass": 400000.0,
    "year": "1917",
    "lat": 34.7,
    "lng": 117.0,
    "type": "Iron",
    "status": "Found"
  },
  {
    "name": "Mount Joy",
    "mass": 384000.0,
    "year": "1887",
    "lat": 39.78333,
    "lng": -77.21667,
    "type": "Iron, IIAB",
    "status": "Found"
  },
  {
    "name": "Mont Dieu",
    "mass": 360000.0,
    "year": "1994",
    "lat": 49.55,
    "lng": 4.86667,
    "type": "Iron, ungrouped",
    "status": "Found"
  },
  {
    "name": "Hugoton",
    "mass": 350000.0,
    "year": "1927",
    "lat": 37.2,
    "lng": -101.35,
    "type": "H5",
    "status": "Found"
  },
  {
    "name": "Longtian",
    "mass": 350000.0,
    "year": "1991",
    "lat": 27.35,
    "lng": 108.5,
    "type": "Iron, IIIAB",
    "status": "Found"
  },
  {
    "name": "Kokstad",
    "mass": 341000.0,
    "year": "1884",
    "lat": -30.55,
    "lng": 29.41667,
    "type": "Iron, IIIE",
    "status": "Found"
  },
  {
    "name": "Bjurb\u00f6le",
    "mass": 330000.0,
    "year": "1899",
    "lat": 60.4,
    "lng": 25.8,
    "type": "L/LL4",
    "status": "Fell"
  },
  {
    "name": "Millbillillie",
    "mass": 330000.0,
    "year": "1960",
    "lat": -26.45,
    "lng": 120.36667,
    "type": "Eucrite-mmict",
    "status": "Fell"
  },
  {
    "name": "Mount Edith",
    "mass": 326000.0,
    "year": "1913",
    "lat": -22.5,
    "lng": 116.16667,
    "type": "Iron, IIIAB",
    "status": "Found"
  },
  {
    "name": "Sterlitamak",
    "mass": 325000.0,
    "year": "1990",
    "lat": 53.66667,
    "lng": 55.98333,
    "type": "Iron, IIIAB",
    "status": "Fell"
  },
  {
    "name": "Seymchan",
    "mass": 323300.0,
    "year": "1967",
    "lat": 62.9,
    "lng": 152.43333,
    "type": "Pallasite, PMG",
    "status": "Found"
  },
  {
    "name": "Estherville",
    "mass": 320000.0,
    "year": "1879",
    "lat": 43.41667,
    "lng": -94.83333,
    "type": "Mesosiderite-A3/4",
    "status": "Fell"
  },
  {
    "name": "Tamarugal",
    "mass": 320000.0,
    "year": "1903",
    "lat": -20.8,
    "lng": -69.66667,
    "type": "Iron, IIIAB",
    "status": "Found"
  },
  {
    "name": "Guffey",
    "mass": 309000.0,
    "year": "1907",
    "lat": 38.76667,
    "lng": -105.51667,
    "type": "Iron, ungrouped",
    "status": "Found"
  },
  {
    "name": "Nova Petropolis",
    "mass": 305000.0,
    "year": "1967",
    "lat": -29.43333,
    "lng": -50.91667,
    "type": "Iron, IIIAB",
    "status": "Found"
  },
  {
    "name": "Bruderheim",
    "mass": 303000.0,
    "year": "1960",
    "lat": 53.9,
    "lng": -112.88333,
    "type": "L6",
    "status": "Fell"
  },
  {
    "name": "Gressk",
    "mass": 303000.0,
    "year": "1955",
    "lat": 53.23333,
    "lng": 27.33333,
    "type": "Iron, IIAB",
    "status": "Found"
  },
  {
    "name": "Mocs",
    "mass": 300000.0,
    "year": "1882",
    "lat": 46.8,
    "lng": 24.03333,
    "type": "L5-6",
    "status": "Fell"
  },
  {
    "name": "Putinga",
    "mass": 300000.0,
    "year": "1937",
    "lat": -29.03333,
    "lng": -53.05,
    "type": "L6",
    "status": "Fell"
  },
  {
    "name": "North Chile",
    "mass": 300000.0,
    "year": "1875",
    "lat": -23.0,
    "lng": -69.0,
    "type": "Iron, IIAB",
    "status": "Found"
  },
  {
    "name": "Tianlin",
    "mass": 300000.0,
    "year": "1956",
    "lat": 24.3,
    "lng": 106.1,
    "type": "Iron, IAB complex",
    "status": "Found"
  },
  {
    "name": "Morland",
    "mass": 295000.0,
    "year": "1890",
    "lat": 39.33333,
    "lng": -100.06667,
    "type": "H6",
    "status": "Found"
  },
  {
    "name": "Bur-Abor",
    "mass": 290000.0,
    "year": "1997",
    "lat": 3.98333,
    "lng": 41.65,
    "type": "Iron, IIIAB",
    "status": "Found"
  },
  {
    "name": "Estacado",
    "mass": 290000.0,
    "year": "1883",
    "lat": 33.9,
    "lng": -101.75,
    "type": "H6",
    "status": "Found"
  },
  {
    "name": "Morasko",
    "mass": 290000.0,
    "year": "1914",
    "lat": 52.46667,
    "lng": 16.9,
    "type": "Iron, IAB-MG",
    "status": "Found"
  },
  {
    "name": "Clovis (no. 1)",
    "mass": 283000.0,
    "year": "1961",
    "lat": 34.3,
    "lng": -103.13472,
    "type": "H3.6",
    "status": "Found"
  },
  {
    "name": "Rio Limay",
    "mass": 280000.0,
    "year": "1995",
    "lat": -39.85,
    "lng": -69.48333,
    "type": "L5",
    "status": "Found"
  },
  {
    "name": "Sanclerlandia",
    "mass": 279000.0,
    "year": "1971",
    "lat": -16.21667,
    "lng": -50.3,
    "type": "Iron, IIIAB",
    "status": "Found"
  },
  {
    "name": "South Dahna",
    "mass": 275000.0,
    "year": "1957",
    "lat": 22.56667,
    "lng": 48.3,
    "type": "Iron, IAB complex",
    "status": "Found"
  },
  {
    "name": "Mount Padbury",
    "mass": 272000.0,
    "year": "1964",
    "lat": -25.66667,
    "lng": 118.1,
    "type": "Mesosiderite-A1",
    "status": "Found"
  },
  {
    "name": "Saint-S\u00e9verin",
    "mass": 271000.0,
    "year": "1966",
    "lat": 45.3,
    "lng": 0.23333,
    "type": "LL6",
    "status": "Fell"
  },
  {
    "name": "Lake Murray",
    "mass": 270000.0,
    "year": "1933",
    "lat": 34.1,
    "lng": -97.0,
    "type": "Iron, IIAB",
    "status": "Found"
  },
  {
    "name": "Miles",
    "mass": 265000.0,
    "year": "1992",
    "lat": -27.83333,
    "lng": 150.33333,
    "type": "Iron, IIE",
    "status": "Found"
  },
  {
    "name": "Potter",
    "mass": 261000.0,
    "year": "1941",
    "lat": 41.23333,
    "lng": -103.3,
    "type": "L6",
    "status": "Found"
  },
  {
    "name": "Suizhou",
    "mass": 260000.0,
    "year": "1986",
    "lat": 31.61667,
    "lng": 113.46667,
    "type": "L6",
    "status": "Fell"
  },
  {
    "name": "Tishomingo",
    "mass": 260000.0,
    "year": "1965",
    "lat": 34.25,
    "lng": -96.68333,
    "type": "Iron, ungrouped",
    "status": "Found"
  },
  {
    "name": "Dalgety Downs",
    "mass": 257000.0,
    "year": "1941",
    "lat": -25.33333,
    "lng": 116.18333,
    "type": "L4",
    "status": "Found"
  },
  {
    "name": "Boguslavka",
    "mass": 256000.0,
    "year": "1916",
    "lat": 44.55,
    "lng": 131.63333,
    "type": "Iron, IIAB",
    "status": "Fell"
  },
  {
    "name": "Dhofar 020",
    "mass": 256000.0,
    "year": "2000",
    "lat": 19.03333,
    "lng": 54.51667,
    "type": "H4/5",
    "status": "Found"
  },
  {
    "name": "Uegit",
    "mass": 252000.0,
    "year": "1921",
    "lat": 3.81667,
    "lng": 43.33333,
    "type": "Iron, IIIAB",
    "status": "Found"
  },
  {
    "name": "Omolon",
    "mass": 250000.0,
    "year": "1981",
    "lat": 64.02,
    "lng": 161.80833,
    "type": "Pallasite, PMG",
    "status": "Fell"
  },
  {
    "name": "Pultusk",
    "mass": 250000.0,
    "year": "1868",
    "lat": 52.76667,
    "lng": 21.26667,
    "type": "H5",
    "status": "Fell"
  },
  {
    "name": "Netscha\u00ebvo",
    "mass": 250000.0,
    "year": "1846",
    "lat": 54.23333,
    "lng": 35.15,
    "type": "Iron, IIE-an",
    "status": "Found"
  },
  {
    "name": "Shangdu",
    "mass": 247000.0,
    "year": "1957",
    "lat": 42.5,
    "lng": 114.0,
    "type": "Iron, IIIAB",
    "status": "Found"
  },
  {
    "name": "St. Genevieve County",
    "mass": 244500.0,
    "year": "1888",
    "lat": 37.96667,
    "lng": -90.31667,
    "type": "Iron, IIIF",
    "status": "Found"
  },
  {
    "name": "El Hammami",
    "mass": 240000.0,
    "year": "1997",
    "lat": 23.28333,
    "lng": -10.81667,
    "type": "H5",
    "status": "Found"
  },
  {
    "name": "Sacramento Mountains",
    "mass": 237200.0,
    "year": "1890",
    "lat": 32.91667,
    "lng": -104.66667,
    "type": "Iron, IIIAB",
    "status": "Found"
  },
  {
    "name": "Homestead",
    "mass": 230000.0,
    "year": "1875",
    "lat": 41.8,
    "lng": -91.86667,
    "type": "L5",
    "status": "Fell"
  },
  {
    "name": "New Concord",
    "mass": 230000.0,
    "year": "1860",
    "lat": 40.0,
    "lng": -81.76667,
    "type": "L6",
    "status": "Fell"
  },
  {
    "name": "Muonionalusta",
    "mass": 230000.0,
    "year": "1906",
    "lat": 67.8,
    "lng": 23.1,
    "type": "Iron, IVA",
    "status": "Found"
  },
  {
    "name": "Alfianello",
    "mass": 228000.0,
    "year": "1883",
    "lat": 45.26667,
    "lng": 10.15,
    "type": "L6",
    "status": "Fell"
  }
];