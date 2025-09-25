import React from "react";

/*
responsive design(className ="container"):
- sm ~ 640px
- md ~ 768px
- lg ~ 1024px
- xl ~ 1280px
- 2xl ~ 1536px
*/

/*
color(syntax: prefix(text,border,bg,...)-color-shade)

prefix is ultility such as bg-*, text-*, outline-*, border-*, shadow-*, decoration-*
color such as red,blue,....

divide-x/divide-y divide-color-shade
outline decoration-color-shade
border border-color-shade


*/

/*
margin(syntax:m):
mt ~ margin-top
mb ~ margin-bottom
mr ~ margin-right
ml ~ margin-left
mx ~ x vertical(left,right)
my ~ y vertical(top,bottom)

mb-0 ~ 0px
mb-1 ~ 4px
mb-2 ~ 8px
...
mb-4 ~ 16px

-> 1 = 0.25rem = 4px 
mb-auto ~ auto
mb-px ~ 1px
*/

/*
box-shadow 
shadow-sm ~ 1px
-lg ~ 15px
-md ~ 2px
-xl ~ 25px
-2xl ~ 50px
-inner
-none
*/

/*
accent use for checkbox
syntax: accent-color-shade/opacity
*/

/*
w-auto
w-min
w-fit
w-max
*/

/*
h-auto
h-min
h-max
h-fit
h-[number]
*/

/*
z-index:
syntax:z-[number]
but have to have position:relative, fixed, sticky, absolute
*/

/*
position: relative , fixed , absolute , sticky
and we have w-[number] h-[number] can apply in position or can arrange it by using top-[number],left-,right,bottom
relative is the position which comparing the true origin website top left the website is default
*/

/*
size:
instead of w-50 h-50 ~ size-50 or size-[50px]
*/

/*
display
syntax: block,inline-block,inline,hidden
w and h is activied when have block but direction such top right left is not acctive if it not position

*/

/*
float
syntax: float-right,float-left,float-start,float-end,float-none
addition: clear-left, clear-right, clear-both, clear-start, clear-end,clear-none
*/

/*
border
border-sm,lg
border-none,radius,solid,dashed
border border-blue-500
or
rounded:
rounded-sm border border-blue-500
rounded-[12px]
rounded-tl-xl 
*/

/*
cursor-pointer
cursor-progress
cursor-not-allow
*/

/*
bg-fixed cố định viewpoint và không cuộn theo nội dung
bg-scroll cuộn theo nội dung(mặc định)
bg-localcuộn theo overflow 
*/

/*
bg-clip-border : default tính từ border
bg-clip-padding: nhét padding (viền border)
bg-clip-text: chỉ hiện trong text
bg-clip-content: nhé vào content
*/
import { Image } from "../../assets/images";

function HomePage() {
  return (
    <div>
      <p>1. This is bg-fixed</p>
      <div
        className="h-44 w-32 bg-cover bg-center"
        style={{ backgroundImage: `url(${Image.flag})` }}
      ></div>
    </div>
  );
}

export default HomePage;
