let number = null

let number_conversion = Number(number)

// console.log(number_conversion);
// console.log(typeof number_conversion);

/*
                NUumber Convirsion
-------------------------------------------------------------------
Original_Value   |   Conversion_Value   |   TypeOf_After_Conversion
-------------------------------------------------------------------
undefine         |    NaN               |   Number
'string'         |    NaN               |   Number
'33'             |    33                |   Number
true, false      |    1,0               |   Number
null             |     0                |   Number
--------------------------------------------------------------------
*/


let string = true

let string_conversion = String(string)

// console.log(string_conversion);
// console.log(typeof string_conversion);


/*
                String Convirsion
-------------------------------------------------------------------
Original_Value   |   Conversion_Value   |   TypeOf_After_Conversion
-------------------------------------------------------------------
undefine         |    undefine          |   string
33               |    '33'              |   string
true, false      |    true, false       |   string
null             |    null              |   string
--------------------------------------------------------------------
*/



let boolean = null

let boolean_conversion = Boolean(boolean)
console.log(boolean_conversion);
console.log(typeof boolean_conversion);


/*
                Boolean Convirsion
-------------------------------------------------------------------
Original_Value   |   Conversion_Value   |   TypeOf_After_Conversion
-------------------------------------------------------------------
undefine         |    false             |   Boolean
33               |    true              |   Boolean
'string'         |    true              |   Boolean
null             |    false             |   string
--------------------------------------------------------------------
*/
