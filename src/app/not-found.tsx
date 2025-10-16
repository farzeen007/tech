
import Button from '@/components/common/Button';
import { Metadata } from 'next';
import Link from 'next/link';
import { memo } from 'react';

// Memoized SVG Robot Component for performance
export const RobotSVG = memo(() => (
  <svg
    version="1.1"
    xmlns="http://www.w3.org/2000/svg"
    x="0px"
    y="0px"
    width="206.5px"
    viewBox="0 0 326.5 592"
    className="mx-auto block h-auto w-full max-w-[206px] overflow-visible"
    aria-hidden="true"
  >
    <style>{`
      .robot-fill { fill: #FFFFFF; }
      
      @keyframes verticalAnimation {
        0% { transform: translateY(-10px); }
        100% { transform: translateY(10px); }
      }
      
      @keyframes blinkLight {
        0% { opacity: 0; }
        100% { opacity: 1; }
      }
      
      @keyframes blinkEye {
        0% { transform: scaleY(0); }
        4% { transform: scaleY(1); }
      }
      
      @keyframes moveLeftArm {
        0% { transform: rotate(0); }
        100% { transform: rotate(4deg); }
      }
      
      @keyframes moveRightArm {
        0% { transform: rotate(0); }
        100% { transform: rotate(-4deg); }
      }
      
      @keyframes shadowAnimation {
        0% { transform: scale(1); opacity: 0.4; }
        100% { transform: scale(1.15); opacity: 0.6; }
      }
      
      .robot-body {
        animation: verticalAnimation 1s infinite alternate ease-in-out;
        will-change: transform;
      }
      
      .robot-light {
        animation: blinkLight 0.5s infinite alternate steps(2);
        will-change: opacity;
      }
      
      .robot-eye {
        animation: blinkEye 1.8s infinite alternate linear;
        transform-origin: 50% 50%;
        will-change: transform;
      }
      
      .robot-left-arm {
        animation: moveLeftArm 1s infinite alternate ease-in-out;
        transform-origin: 50% 10%;
        will-change: transform;
      }
      
      .robot-right-arm {
        animation: moveRightArm 1s infinite alternate ease-in-out;
        transform-origin: 50% 10%;
        will-change: transform;
      }
      
      .robot-shadow {
        animation: shadowAnimation 1s infinite alternate ease-in-out;
        transform-origin: 50%;
        will-change: transform, opacity;
      }
    `}</style>

    <g className="robot-shadow">
      <image
        width="192"
        height="103"
        xlinkHref="data:image/png;base64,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//u//kH//e//pP/7xy/05x9f09///hU//q/f8fFfv//e/86/fv+Gfvz5G/rp57/Td//8O/3jH/+gv//jH/T9d3+n7777jn74hx/++zu//vbx5vq7b+hf8HP/+Nff6R//+jv9618/0P/7+/+j77+ffvb//i/98P3P9MMPv9EPP/ydfvjXv+lfP35L333/HR3qdty7tG37t8Xrf/wxPH/2N6Xvvv1W/r+vX/n+/J1+/Olr+unHr+krJQe+1w/f6+vf/06vcl/fvX796//83x/pn//8lv713bf0/bev37/7lv7+t2/p77/+TN//46f07df/pl//9QP9/d+/0F//+hN99e+f6d9//YN++uVX+nV++L/+Tv/83//t/06/fP0t/fh6ff/xM/3t5x/p++++p3/+8z+v7ZvXH0f/+vf/vLZ//l+bP/c//tuf//iPT8O///o7/fLL3+nvf/9b+Nvfv6X/+cf/Hv717x/pxzd/Bx//bXz59/+kv/7zA/34w9fvP/vP//6d/va3b9/f/4v+5y+/0N//wd/nx++////f/0H//Z8/0Ve//kDffPsL/ePv39G//vY9/e3v39G3r9f3yx/f0l9++Tf98+/f0/fffkP//Pvr8b9//pb+/o/v6W8//+N14vf/+a+39z/++CP9+4/vwv/91xvG//pv+uvffqYfv/uJ/oqfQ7j+Xf+uf35H//O//wvf+Q/+Pf+kr/H7fqD/+d+/0f/937/Tf/+3+Pyn8H/0P/8F4PwX/Jz8T//93/A5vk5v//e/4Of/8/p9Xp+v//N/6Gf6m/7zn/+m//c///P64z/pl//Z0o//+p7+8f/+93XS43/++Pd/XVe/vQUJ5PrPv/7vX+H337x+1//8z//Sv/7+L4mev3tzf/7x7zZ3Ye7bt9+/tX/8g37+6ff0yy/ftf/1v7+2X/31r/aXr/5qf/3rX/0v//ub/+Wrv7h//etf7c//9Vf/yy//6fHzf/U///rV+/vf/9X88uVf/F9//dX/8pe/uP/861/dX//y5/Dn//rL+3v88pc/h7/+5S/h119+CX/9y8/+r7/++vr7Hv/8i//zn18Ff/71F//Xv/7Z/+Mvv/i//OUv/l9//bP/65//9P/v//s//n/+53/83//zP/4ff/mL/8tf/uz/8pe/+L/+9Wf/l7/86f/+l5/DL3/+2f/yl5/9L3/+0f/ypx/d13/+0fzpT3/0X/7pT+7Lr/7k/vyrf/K//OlP/s9/+tX94x8/+r/84x/+p3/8w//pT3/yf/7Tn/yXX/7Jf/nlH/wvf/mD/+Uvf/C//Plr//Mv/+D//df/8P/85//wf/7zH/6f//yH/+c//+n/+c9/+r/89Q/+n3/5g//zL1/7P//5V//Pf/7df/n1V//PL3/3v/zylvDz6/3/8l+/+H/++Tf/51+/9b/+9Vv/61//5r/86lfKY3Fz9zWgP/31L/7nP//F/erj///zn/Bf//rZf/3vv/p//OMf/qf8N//yC/znX/4T/ovt13/86/Uzf/a//uXPv/k///bnP//1r/+gn//8J/35x5/o179+S3/+6xd0dXVl3v3/b/thQFbhZzTbHx2fY/3HmV8zZftyQGSQ+F/M/fB/23yD/cP+mLcHHXv9rv/D9fh+F6MPXvNZwP1r+4XhveZ5+RxC2NeDFv+gP/q9f/Te78PnP+h92+O5vv3Mv/tvjX98v8R48HGfD38+0+/xZn/8r8/Bz9/3e8r7v+cD7t3h9X/8W8P38R7v+rvfd7/f+/vXKfA73+f3P/R3r8b3v+/Z5vzv+DjbP+J7H3P/zu/ffTp/4d6fH/P/3P36fNj5L/X6X8nv/+i/1+/18P/kLf7Xe7z+p97yh+9T/v3//3fv83fP/Tz3+Lx9/O/7e3+f39Fv/N0f+j5v+b0z/jfj//sv+b7v8T5t/vsv9/sf+V73+Y3K//i3v+97v/dv7r8vAe7+Tved//H7K+//H7r/wd/7O35r//+87d7/ld//e1/j8oFW4Y++NktgcKftP/oNkqff8P7dge88dj53f/9+9/99fx+/z9kf6x/z/Xy41/++939Uu3+v1+M+z78Hxv/u8/y/e+/nfaz3v/+93/t9v+9dP/9j7v+db/Ex96r8znv/yPf93b/7+e/5/t/ye/9Svv+P+j3/n7/nR9/3/9vvf+Lf/+W//z2/39/9uv0Hv/f/+1///nuc+z9xb++z/z+26//P8d/u8f//9/o/+vt/29/9O77u2/97fU+5m3z/fDcBGLt/xtf8u16T3wDT7JM+6w/+Mf/ev+9H3Xf8u3/X+/3P/+47P/T7/z3f/7/xN/y+5+/+2/yO7/e+7/P+//n3/I/9He/593/Uv/fe3/s+j7t+73vfP/w+/+N3/fe++w993uf/5d/zu+5V+cDv/aXc52/x+9/h9/8a/u43A/v/v9/vc+A/5Pe/933u+jz7P/T9/73f79/1uj/2O/5//e73us/f9fd/jN/3n7vX/+l/1N//n/zv9b7f7/d/xO/9T91D+Q9f23//tX7f93zf+/u7f7fPgv+3+n3/73zvv/d9P+J3//e+//v/9nf+v/U933vPX/v6V/y+9/8N5e//f//uHwbPe32f97xfH+Q6/qY1+o+9F/+x79+9J//PH/N//4f+7t/z+/6ef/v/23v9z0f8/3P/u37Xf/e+vP3OfV77l/L/8X0/5H7+O37/7/c9/r0D/G29/h/8Hb/v/f57fmN/13f4f/e9/v/8vm/09V/C3/67/97v9WH3qnxAg+v/AUiaOqO8dO01AAAAAElFTkSuQmCC"
        transform="matrix(1 0 0 1 66.2048 489)"
      />
    </g>

    <g className="robot-body">
      <path
        className="robot-fill"
        d="M152.7,89.2h-0.1v21.4h19.6V89.8c6.8-3.4,11.4-10.4,11.4-18.5c0-11.5-9.2-20.8-20.6-20.8c-11.4,0-20.6,9.3-20.6,20.8C142.4,79,146.6,85.6,152.7,89.2z"
      />
      <path
        className="robot-fill"
        d="M162.2,466c23.3,0,43.1-14.9,50.6-35.8H111.5C119.1,451.1,138.9,466,162.2,466z"
      />
      <g>
        <path
          className="robot-fill"
          d="M159.1,356c1,0.9,2.4,1.3,4.2,1.3c1.8,0,3.2-0.6,4.5-1.9c1.2-1.2,1.8-2.7,1.8-4.4v-21.4l-12.5,22.4C157.4,353.8,158.1,355.1,159.1,356z"
        />
        <polygon className="robot-fill" points="213.7,338.4 213.7,314.8 194.8,338.4" />
        <path
          className="robot-fill"
          d="M163.3,313.3c-1.7,0-3.2,0.6-4.5,1.8s-1.9,2.7-1.9,4.4V341l12.5-22.5C168.6,315,166.6,313.3,163.3,313.3z"
        />
        <path
          className="robot-fill"
          d="M283.5,262.5v-42.8c0,0-4.2-78-68.6-102.3c-19.1-7.2-36.6-10.1-51.7-10.7c-15.1,0.5-32.6,3.5-51.7,10.7C47.2,141.7,43,219.7,43,219.7v42.8l0,65.7v20.6c-0.1,1.7-0.3,3.3-0.3,5c0,1.8,0.1,3.6,0.3,5.4v0.5h0c2.7,34.3,29.3,61.7,63,65.4l0,0.5h57.3h57.3l0-0.5c33.7-3.7,60.3-31.2,63-65.4h0v-0.5c0.1-1.8,0.3-3.6,0.3-5.4c0-1.7-0.1-3.4-0.3-5v-20.6L283.5,262.5z M131.8,344.8h-6.3v18.9h-12.6v-18.9H87.6v-6.3l25.2-31.5h12.6v31.5h6.3V344.8z M182.2,351.1c0,3.4-1.2,6.4-3.7,8.9s-5.4,3.7-8.9,3.7H157c-3.4,0-6.4-1.2-8.9-3.7c-2.5-2.5-3.7-5.4-3.7-8.9v-31.6c0-3.4,1.2-6.4,3.7-8.9c2.5-2.5,5.4-3.7,8.9-3.7h12.6c3.4,0,6.4,1.2,8.9,3.7s3.7,5.4,3.7,8.9V351.1z M232.6,344.8h-6.3v18.9h-12.6v-18.9h-25.2v-6.3l25.2-31.5h12.6v31.5h6.3V344.8z M231,242.4c-7.7,2.5-24,1.2-31.4,0c-6.8-1.2-65.8-1.2-72.6,0c-7.4,1.2-23.7,2.5-31.4,0c0,0-22.2-1.9-22.2-30.5c0,0,0-31.7,22.2-51c21.5-18.7,53.9-22.8,66.6-23v0c0.2,0,0.4,0,0.6,0c0.2,0,0.4,0,0.6,0c0.2,0,0.4,0,0.6,0c0.2,0,0.4,0,0.6,0v0c12.7,0.2,45,4.3,66.6,23c22.2,19.3,22.2,51,22.2,51C253.2,240.6,231,242.4,231,242.4z"
        />
        <polygon className="robot-fill" points="112.9,338.4 112.9,314.8 94,338.4" />
      </g>

      <g className="robot-light">
        <circle className="robot-fill" cx="163.1" cy="71.5" r="19.5" />
      </g>

      <ellipse className="robot-eye robot-fill" cx="215.5" cy="206.9" rx="11.2" ry="16" />
      <ellipse className="robot-eye robot-fill" cx="108.7" cy="206.9" rx="11.2" ry="16" />

      <circle className="robot-fill" cx="42.8" cy="294.2" r="32.4" />
      <circle className="robot-fill" cx="283.8" cy="294.2" r="32.4" />

      <path
        className="robot-left-arm robot-fill"
        d="M32.8,388.4v-95.1c0-5-4-9-9-9H19c-5,0-9,4-9,9v95.1c-6,3.8-10,10.5-10,18.1c0,11.8,9.6,21.4,21.4,21.4s21.4-9.6,21.4-21.4C42.8,398.8,38.8,392.2,32.8,388.4z"
      />
      <path
        className="robot-right-arm robot-fill"
        d="M316.6,388.4v-95.1c0-5-4-9-9-9h-4.8c-5,0-9,4-9,9v95.1c-6,3.8-10,10.5-10,18.1c0,11.8,9.6,21.4,21.4,21.4s21.4-9.6,21.4-21.4C326.5,398.8,322.6,392.2,316.6,388.4z"
      />
    </g>
  </svg>
));

RobotSVG.displayName = 'RobotSVG';



export const metadata: Metadata = {
  title: 'Page not found',
  description:
    'Stay updated with the latest insights, trends, and news in technology and IT solutions. Explore expert articles, tips, and industry updates from UNILAW Technologies.',
  alternates: {
    canonical: 'https://unilawtech.com/404',
  },
};

export default function NotFound() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-[radial-gradient(circle_at_25%_25%,_#0d3a5c,_#000334),radial-gradient(circle_at_75%_75%,_#000334,_#0d3a5c)] py-16 text-white">
      {/* Robot SVG - Optimized with proper sizing */}
      <div className="mb-10 w-full max-w-[120px]">
        <RobotSVG />
      </div>

      {/* Content Container */}
      <div className="mx-auto flex max-w-2xl flex-col text-center">
        <h1 className="mb-4">404 - Page Not Found</h1>

        <span className=" mb-10">
          Oops! Robo, your personal robot, couldn’t find the page you’re looking for. Please check
          the URL or return to the homepage.
        </span>

        <Link href="/">
          <Button arrow={false}>Return to Home</Button>
        </Link>
      </div>
    </div>
  );
}
