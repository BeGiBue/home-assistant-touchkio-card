// TouchKio Card v2.2.0
// SPDX-License-Identifier: AGPL-3.0-only
// Copyright (C) 2026 BeGiBue
// Dieses Programm ist freie Software unter der GNU Affero General Public License, Version 3 (siehe LICENSE).
// Es wird ohne jede Gewährleistung bereitgestellt.
// Einzeldatei: Steuerung und Status für TouchKio (Raspberry-Pi-Kiosk) im Stil der NAS Card.
const TOUCHKIO_CARD_VERSION="2.2.0";
// Gleicht den Inhalt an neues Markup an, statt ihn neu aufzubauen: gleiche Elemente bleiben bestehen (Fokus, geöffnete Auswahl, geladenes Bild), nur geänderte Attribute und Texte werden gesetzt.
// Gleicht den Inhalt eines Elements an neues Markup an, statt ihn neu aufzubauen: Elemente an derselben Stelle mit
// demselben Tag (und derselben Kennung) bleiben bestehen, nur geänderte Attribute und Texte werden gesetzt. So bleiben
// Tastaturfokus, laufende Übergänge und geladene Bilder erhalten. Das Markup stammt aus denselben, maskierenden
// Vorlagen wie beim ersten Aufbau; ein <template> führt nichts aus und lädt nichts.
function tkMorph(el,html){
  const tpl=document.createElement("template");
  tpl.innerHTML=html;
  const KEYS=["data-more","data-press","data-toggle","data-install","data-pkgs","data-select","data-page","data-slider"];
  const key=n=>{for(const a of KEYS){const v=n.getAttribute(a);if(v!==null)return a+"="+v;}return"";};
  const same=(a,b)=>a.nodeType===b.nodeType&&(a.nodeType!==1||(a.tagName===b.tagName&&a.namespaceURI===b.namespaceURI&&key(a)===key(b)));
  const sync=(from,to)=>{
    let f=from.firstChild,t=to.firstChild;
    while(t){
      const nt=t.nextSibling;
      if(f&&same(f,t)){
        if(f.nodeType===1){
          for(const a of Array.from(f.attributes))if(!t.hasAttribute(a.name))f.removeAttribute(a.name);
          for(const a of Array.from(t.attributes))if(f.getAttribute(a.name)!==a.value)f.setAttribute(a.name,a.value);
          sync(f,t);
        }else if(f.nodeValue!==t.nodeValue)f.nodeValue=t.nodeValue;
        f=f.nextSibling;
      }else if(f){const nf=f.nextSibling;from.replaceChild(t,f);f=nf;}
      else from.appendChild(t);
      t=nt;
    }
    while(f){const nf=f.nextSibling;from.removeChild(f);f=nf;}
  };
  sync(el,tpl.content);
}
const EMBEDDED_IMAGE_URL="data:image/webp;base64,UklGRsZXAABXRUJQVlA4WAoAAAAQAAAAfQEAzwIAQUxQSIoRAAAB/yckSPD/eGtEpO4jbgOwbRsAojv+f9gNbska0f8JwEFumySrwGxVsyOUY5Lu5ddQzK+hmO+mdcavsY74NfRv6TUsaaxUVR+SGNQdkMOqIgC47XYK6FetSRTFbds40v5jJ9frMyImgLLV2B96DeTT2u2H2u2i7QZ2zCDQ3eo6Ar3NsTPR17Zty9Ta1nZcN2mx7u7uvtb6X3Hvf6Mvueuqu7v3GHH3kBbDCqIkaFVR8jz32YVGoAqoswkQERPgfdu2Y5Kk7dv28wqmbdsupCuS5Rq03T2e2/Z/beRxfLjOiEZlRpwfI2ICMKokom40WJH6jo47Rdz//ciR+60CSEiYWMoZ9cNIJVLZvJrJ1L9QpdHGjfszx/bfvNOCJJlGdYSDE88WJwq5MHqx36FccUDkvaEAmH1w4R9HL2WSlFCkOuZ1nGhldb9blc2nIyGnjAYtJzUkQQRw+98/PFgSKSQgwI367Vkk9B896RQa3BmmcasjlPshJSKY/sv3DkhKEoooYsSLk1UB2eL1bAxz4u6A6oifppSY/uUXMaUERYRF6k6ttSMN1/Y6yP8/jZoDkngvpcSp/YwEKNWxSFy9+7ttIowdzZVo3BpQxvstpfWLESy0agHl3KgbejIIk7WdigijG2006o5iWQP3YKb69ES01MopZ9Rtm2kXUFi6WS1BGBggbjHlxP0sY+3xZCskxdxz8cntPkEYOd9uy4V24m45SbH7XVC9WoegFkWKGXWzgAae7LajvkeLRb6nRSQeVBlDZcyklkJC4O7Ey30FoLh6vVggG14uEvWIq44iD66cwuysMDV7iggHnPjoTBkorlwvF4HCYIWoRaTIwx8Y+NN/uyjgzZqUMxru3FkuQ2Hu2VwRCEXqWkSKNJVzv/zuCai5khC4Ea8EoLRcm8oozu5207B7TIo0oWZ0Xa40RwJF3ImPdIjy+vVCAajM9BP1nKOIaHYVdEdHgTWrIsKdRnvXuoV6To76RaEvI+4GSMo11RJai0iAe6Rude2gR6j/aL1dEIhbTCIBSyhiTr5aBkL/8dNOCANbQzRsOaFYs69VTTnljPqDQwX1nx/3CELPNHH3iCLKtZJadRQR7rn4/GqbgPJmbTqoUqWuOSCJ1lWZ0GohRSwCCCjNnkyFbOJwukCj7jGJ1re8zcovIXAjWu0UqG33YixA29IUDRsCRCs9cBytRMoJHHCilbkuUd2/nAygyliRuOUUEa34walYSaSIe65uaXWtDQ2c7naKrEJdc0ASrb1SdU8ZWgEkQG7ECwHCyPFmFbKpRyM06B6TSINi94FukuoY0fbeDAqLV2slKIwtiLgDrpxIjIr6dxuhDlNODjh1q8t9orx5PZtB1l8lbhEh0qXiX3s6SALcc/Hxx+MZqPvpXrcIBeIWkyJpU1H/biO0XJIAN6KVAnQfHPeJto2VAo26R6RYGlX8a+9ySIA78dEuZTPX2xXUPVci6jlHOZFgFfXvNkJLI7k5QN9ar1DX8VwJ/x/i5iCkXMqVt31bNi1F4M4ZerJSUt9SMHDiFpFIxOJigx9A3FE6fzP/PzRqCMgi6Vjed8L3jztmnrwrA5ZTToEk7bxss4cR7X+4ugNDWS5pi71FHjJ4z584mDISuHyg1ljAqx4FU0Yad06zxQjSDu6yQDqf6F5E8P9RJJ2L+Z1FGF7ef+E8YGwhQZbjtBBMFMhwcXH6EoHrleb6M7IduX8mYXtZ8ddYlvBuyh5I9eH/J77D0p3rz7ECqT7cre+4SPgXeEh2uisd40p3vtaHSPhHeEh3VqnhSnfM9yES/rl7SHjhFFPC6+oh6W/8J0p5l6S9VyOcn1iXe9J5iuoB63HjhPNgetp7YtP/T5FtbvHeANl36mscpEK4DmYm2TOBTKcoYWDIdgs25vG+zLepVnlv6hHvHU3hO/Wxn+Q7KGcI5yEo28YDWle8x65WkvOuT2P9okDOc768VyuQ7xSXtjgPjhDZeROEnCc25N9ue+/+Veul+i7CdBkIrirkuJRv8v9FxvGZoeMLmF5cGkW+g1r2nnj6/rBeFeOrT6cI4zF+EOs/uIecV4on/Ytm23uDo8h3MHoQ4ysx5DygMJ/pZb57W50X7CWVtlOqXsL6rYb3FN5bD1Dmu6dkveNjZN+JwfMYXxSzyHeAMHxejOEVN7ci30E/zkucpa+0nYJ5ngY0zAd1w5VttFBwlj6zKcZrLHL/TeQ1ONKHFhJ3Jvw2QioXglxi95LNtZbWC40tqt0wm9LoYhTzZ93G1WH0OIR2tZK8Nt9m0aM1rJ+z9zbCLzkvuAuynVLRT2KxMhu3TrL4ehUZDepVtAgxfhrjK7X6Cd8R3CXkND0ECK9Pb3sYrweHiWw7peIwIdtBs4r1xQagS+uJsUnvDZxExkv1i3i/YT6vt+U8xeAjyHewj8i+C26QjAcF64UX5hvMSc47PITLFKqihxDjN3C5GL/IwxdNZDI4cR09lNVvFWG9zMY8w3pVjK/UOm09rh9zHtybRM7LYglV+mwpFYwRviPY00jyHVy4jfFEo8nTYdb7nCdOk0rbuWZPYnxnpuo8yKwvmEvvVW85T2l+N+E74FQzZDEtVb2Nxx9sQ0ti84NEtp1SPkLIdlBWsb7YLKDMV6ubTEsjhs8jh82US5Rq+wl/idM70FIQ3MHix0nlkoA8No3zA1lv/W45T6EJ6zF80nlwbhj5TsyUsWSlwUAstajUQv5aenH2HM6L6QG8P2++p73M1ktUCN8pZvZhfDHyGPIdNJpsIDpoWw+uE9Y7MBbZd6Iygr3LtHRQtPw11rcc/o68lyTbKU0PYv124b0NR8tgWpZy1lyKWloGpXyUsBac2YqWDNg/FXJWsI9ULse9OZylxC1CyyHhbbEBZ3mv1kK+UwzIeXCMyM57QMh5y14UzhOT162X5ncRvgMulyHntUvWpZ53nvrmB63HwEnkvLEHWL9gU+GtwloN0DINDSNbJc6SWNYcNw9ga8XEPpY7GDQWEzfRMkFBuArKzKb/nyifa3rvWC1kO6XWPgXGb9zB+pL31jdsmu/ybMh34uw5nBdzI84DCmzdanaErcW1MeQ72DsTxguGSDi/YPPcQRv5TkwOYXxx8hLqhNJUcHU+OiAYJpmqSdCJ+yZDnupMcW0U40GrxYbxS+sFo85T3DxkPa4PIt9Bo82m/58YF63cIUXdUsHlHOoAReO0o5Squwk6MdjdSPITD27QqeNzOLooOibLUpv+fwJd8t7dKvJdsH82fKcojhIYv5jD+zJfB0vIeXNTGN90+6jzUD5EOI9JQr4DxJPO5b1mw3ni2hDyHfQ/COMFFRLOL9n0/ypaQ75T3L2A8cWpy8h5t1phPMh0rsjyU2ffnnaeGDiNjBf1Mzg/qFnvSeiyXjBF+E6pcRjjixunkO9gZhbri432l9l7Iy1kO6Xi30oYf+oCxhfthvOeVlXmmyWsd2oqZKXJOdRB4sJFvHT4XnQSVCeslDiooLMzRhZ5mk4zs8T66HKeggnCdwQH2slM6ig4eZNspHaTzhazVXwsKjc6DJCR4OAo6jQvD5GsV7K51tJ6KY87L3PjmPPgcgX5TtSz8556mUvvVYedp9TepfCROg44Xw+ZKLhPdF6zwMWpdaAbfJypnML6c0LOW19R5ms2faQuEJUB5KKp7V0Qc/swcXCYUKeRGCUspDR/gqDjxWwOOQgaNbpyYAQTiW7MDB7D+SkPWQ/OtZOMp8l39Cl8F7U3vsR5idZbcb7Gn7dN4btUTr0a6489Z6vCd1FMvRoDN7oGxp+7VWEexaWdqEuimHw17g32EN0C48/dqnDPGIlujWLyNXhXQaabx5+zVeGcbo9i4tWB80fublUYLx8ZDIyf2ie2It8Bx68lnMcL+zBu2UTdJSd8o6jUWQHDNnA0Re66AJBpKqTuQ+Q2SZYpWSFvPUZIhlk5jxypkeQ6BXd397chy3L/n/f+4jopSYTjlKif+sOhGhEi/IaUuPrVz3xz58sJFHYDEUz/e6C64zk7A4VF6isKZFJS7dr56Ze9MFC4Q32NqysMKJPUulXRy18YKMwRj82hFWbBBFPjvOKFgQhjwK0+VuiAMffZF8vgLqUKUeaVCoI7c7+42h0Ck9LESh/cKW9ePDvpxKT0BgGD6um3rzoxpOQGEkax9t2LLjCk1AZIRvH03dFmGTAptYFkMHh4VlutgkkJodCqAJI7jKzNvHsjDCkNBFcJrQqA5A4d33y02QNGSABK1d0Eq6ikOzp3bk72OzGp9ePeNVZb4dB1cP7BGobU2kG7QKsMSO6w9C8ftIFJrd1qLWGlq18+WckwKb0BwWDi9PJ2AncpvSEZcPCPV91gSKkNkNyruxe3671gSKkNCAbd67dnu91gUnJDwqBjr1Y7LOEuJTZAcoeumy8PB8E9pDZAwiivnr3YGcFdaplqzTUCIBlUl37+8QqY1CKdnAmtFUDCYPby2fUQhtTyKJV7crCmlNwJ+9/8YgQstDrQvMXaM2Bw8HFtq+gu1Noor0FAMuh/+3ergHtoZdauwZ3F26vHA0XcQ3oDySgtTRx8sA0mJTcIGDDx4Vc74C6lNpDAGL+tnU+CISW2vGRo49N3i0UwpNQGksHk3ovThRKYlNpAcoexp7eHG8IUbgMiAbz8U4ey5B6SGxAp4IWf3DPVg7vUErRbaykgEjzrvc8/XgVDavbEUAWtqSASMPPm4nAYDKmpg30TsdaCSO4Utr94OwcYoYkLrpNYi0sGi4+fn0wF3KVmDUrW6pI7Yebo5aMFMKQmbU0fMAgzr77YK4BJqQ0kDIZOzy6XCxhSYgMkDCZ337wdAgvJDZDc4dEH5weZu5TcAMmg/4O/WQRMaqKKHgEkjOVnN0cj4B6aI0VtFPUIgHCKyycv9iZwl5ohzp3pJSBgUJ5//fkWGFKzA5dnoqcACYOJjz/fKIIhNTWiQQ8qYYw8vrhcqIBJTUzvKhmM7748Xi1ihOQGkjsMn35da8ek5AZI7rQdXnywBCYlN0AyWPvbm3Fwl5oQ9TggYdni+e3BJJjUZATTRI8DBIPC0i8+WQdDaiKU6kfphSUMpk4vXoyCSc0D10+jHgiQ3GHvs+ulCiY1CTA+Se8cMBh6/PnLLtyFmoDgRBnqmUByp/js25t+wKSHTjG7h6C3lozC3vHtVm8Fkx447lfovSWDtunJTz4r4y49YDAwgXoukDAo/vLnT6fApIdKUfyykXoxQMIIy+e3L0sYaJU69DdEzy4ZVD77w1obIK0+ivZ3Z1IPBxLG0N7znfEFMOlhkRd/3e2ixRcObUOXXx8HTHpYTl67aP0ld+h99+XjDozwYMgLX3clAUDI6Np5+20fmPRAsLXjIhlKBrffPJ4DQ3oAfPiYlACSERZq5+djYEj3XOaTMURiDAZh67O38wUwpPsstj520qOEwcz+i5P5AhjSfZX7vhmzkB4AyR0mDp8/WcnApPsJPsZJlZIBE8frK+dDGNL9k7ecHfWQLEDCgGzvq1+OgiHdL0rV7+AkTgmD/U8vltvApPvl+wmlDkByZ+Dg+dFuAXfpvshbKn9DpNHgDgO3Xx12ghHuh+AXBMlUcqdj7+x2sxv3cA8oVfqdAkgGPetvP5rBXeg9g18QZVIBhMHqFx/PA4b0Hon3v10Jv0ruLJ7VziYBk96XpFd/BOHZ4E5Yfvzy6RQY4f0Q73+bkmkgYFCYvfjiMMM9vAdJr/4YwrgSBv2XF7Ul3KWfmvT+tys5B5AwmPvoyzVwl35KKb/qfQj/Su5Mf/hmow9M+unAoy8hGQgI7nRu3J4ddOIu/TSCR7ZJuDhg0H741c0wGOEnIAICI0vuZNtHb89LuEs/juD/3CwZdN588HgODOkHkwJTSxjZzMvP9wtgSD+ElBI1eQqQDAafnV8sZWAgLUoi0T5/oIqxJQym9m9qc0XAFxVw60+f/ukk5pbcYfzRzcrkbLaoqUv9v71wm5C5gIAB1ena1vbH053+4zNEH6KbAVZQOCAWRgAAMDcBnQEqfgHQAj5tNJZIpCKipiQRenDADYllbmilbaj42edzS4YereW3k2I6eiEV14QzCpbd020Fj7GEMn3Z+b/0+7HUh8cfif+551vR//Z+6L53/9n1vf23/R+wv/d+jd/fv/B6ov6N/wP2992L/tfsZ7zv7h/t/2F/xXyAf0/+7//T2oPWE/t//j9g7+W/2r1mv/P+7vww/2T/t/uB7VH/x9gD0AP+71X/LPrjZR3z/na/x/CP9w8Q66J28evf8r0Dvaf7l4Emp34W9gP9cfHI8Qn61/4PYJ/lX9x/ZX2k9Fj2F7CP88/vnXW9DT9jSSkVBkxGFjBIGFKtHo5iXAgjo5ya6rbvGz/kF1rU+nxkVKuPbujj4KDtfawLrvi1VNh+cEMCNZ2QzOrb1/jDY8/9yb639m0uz0dJd/yxmfvNj1TTVuDW0ZNZCCiB9bo2btDv6OALIEt5c90ks18pZTanFJLSX9BHrXp5w5MdUAtyTmB5YlaD7lKO7AAgOIhjINBLU9uAmT4OpjR/v4ivnt8GL/NDN90Wr0LSZt6KBUgkacP/my8Jo2mgj2TL68SlRIMiQkbTpomsf0xER5DYJs/sWPT19yhs9lHpKa7tpXmmc0aCt83mMJ1Dxc98+7he+Sqxs5FS3Gg31lqyWGL5b3Ok/0JdmaRBvGCIu3ILr5tdu1vNDf5CRhF4iU8+X4g4a7QQ52eypJxN5We+mRqEx45owiaakgEuZyiWMgfurm3ymm5iFxcZLjW8QntpVjeeiInLxveZobs+8o/7hPouYHibqfnseBRkewGRkz5289A1pek2P76Q4Af3ZWPBWO+j50yv0RqEq42VQHJEpNSW3m1M2kVsbWAEOFuhSIESX5BlGAeW7v9fUtStVbDZo4jbfZQSldmjlax70DttWd8DmGtLVynxjbYU9b+11FD7sxjoJsYHI6puPPp480RkxuDvdzZPlUEM7NzFFLMWK8MQt66oa22BffJnIo6H+bcHsbbG2Q3+DwOj5N5RRBLdZqQvS++ordmt71e2rxjYugU2S4XmgtY9IsNQHh6+4643VqiQF+hiNnp/Xkbc+NDj26FRcScsAD5zF9dQsd+PQuVa5i1hgJVMCmrQ5LjZ4LvgX98X78iuvRCZaT7vLPlCJj+kDaumXzEmbKHk9V9dbNWcU2Ka6NZoPPcSPXgAFmvXuhHtx5jyKxKePkJ+6keFNXw+Z7btqr4tTUW/xxfljAFuCKv90nM19Ai6gREEOqAS4onL5tQStr8RShbMujP3/jvINB+lLuiF1KrDqtug2DmFRgPs9S343AA5Slvf6TQO2Z7Z4jeRoOAONNTmN658ShgDFSj3IKKcyaitrDNaKumdZhWt5sJ7C+8hJNqhduFcjP3m8XQgYr8znk3G3BKejARWWLwSVjGu8CLEaM2Abubp81sPbdZebEZSYCH6+XqMz4nWL2+55dDKvZtYKJrL9p1dhkpN7r2LjOI02m7JacbI8v6YYfPfMt3cyPEsjMbV2wqc3GM2hNzFMB/j5l8I1QU+TjfEwiHAsv4tTw6F2z/yFglhYnsTqsMY9AYf321XLCFcw9UDz509cb2ZWOgBh3hPgSFrjdsXWxOUawqYS+M1Ousf7CRrdNw3Axa8yqgyVOBNMvGZhCe/iWYW1v7ATo+jTN7B89IhFrOvQ4rrnTUdhe+xJ/sXLC6E3U1WLNvQqjH0ZOcRQgIJJJnZevoi9O6SAIOk7mOz7pNq6r3vIgEjdGh0pJ6es5cyM7XSvBhT9osZT1BWRPjLD04/ck6hsUXGVe9Vyn+YDLiJUNOgHNx9ImMV7Q2aQcKIVr2lZhlzXYYItAQAjCxZgpxcsv+ZhCZIVG98AE7Av3yh31vNkxcg35SlSSSRfNIrn4hYwjnXwFN+/F01wQdF+InP+VE1H7ggiIZZj2AQcZrASBD+iQrXh+UTtJ7dxTTsQPY7M4mDfKre8PWtYmMA+AkWvxeqn7qupx2BlpynMXhGThx9Y01lz6isCWm7PILEEyI5FVZaZTPPPk8X+DhkZkagC/FHsewFntU5eetphWCR8ycio8OZBpW2el1higWuurD5qNV6GHxOMtFpoPOgbGA7LR/kVrAcyny6Z7ZY+SsZOYMYBGjW9gykGjxswChNy2EqXnL2RwSyLBBRVzQ1DT1iwXrTFYG2tf6tgcYHxBTv2qn9KV/iG59U9ead3YgBIfOOSYSkVLhMsesoVajRHJ9TcsqgQJLSqH5BHTkVDyvz1kljS7ARrQ60HymtZoRsvk08IESRyPQXg8Nh8tvHyHOz3Fq4UNASRhmUW/6SasuLxlRiUNd4lTWYQmjkw9x1A/K81dXSjvriSUmaxfyy3/eH7opPdA9mI4thoOI1BM5DKgwsHJ8lvQm2fCFwUYgoiTqDhG1J8n1mnl21r9yOgxzYlyMpK/cIRVtpy6oQlr6/UkqPHuMvdHF8XmNSarO0cY2SJHq2EfwNILLWHT2wk11vCk3CKLtRJh6uFbr64ZD+os22GA8g2o7y94VLhTA+U16fIUaN4G9OUG5em2tXKQGp3QS7SYsReNyYvXDFt4EdE00HcMcjRZZiB/qRUCCzJ/AYeXvR/xM1QFPd1iS63DJTsyNsLJHKGoi+yB0fiHFfDrDerKUL6d3XSD6ZzLf8/h8k5IqzKUitXHWp5mq79j78/lopVwg9pKcTy/7CN9RLOq0lmC07aGOpQ4g3VBBjrcbMFSpfE4tBp1Dmrnov83kAmb3Dj3LouhpEsHPuZf6fwuEpOsUAJxD9+QRMKswrLddPSAH1IpHiJgu97WqHfuB9OrCOPqaWF9cC1/ozkso6vBZbaODCfMYCViM7Lukq99ia9mjJINN9ujkS2B6dUBVzwmX4yk8Xd2fNvoKIN//FBJd24AsvsC9EQ2ORuS3BZj+ETy3FwrMqZ1ZgKtInNlAbsQztyYJPM7mXuE2aBNYfJ/h3RqH7esSmU8fqmpT/0+IoqyRzJYLi1IvcgUZCVRhCYa3aDHmYJLc3ny3H7Zj9twFLdjz6lOpDx/g1+Z64qfeHyECViETi9mFYzOmN43QsSq38vmT5iETwTy/jMjCEwL+pJrFrhycT5xPBRKh8jfVH971FVWBoayMVLrQZaAfphmQssb8HzJpC/S2o2CdHH/J5J7xJ5UE4O4NkH+4pdWmET1P9dTzEhiWRykYgDO77v0KUBUe5Uj+1XpKQ0g3Eg/3Ei0A5tY958xqSTDmLrTuZFkxn4nzDMF3l+g/3EioMk06rpUmJyB69qACG2YpppE/zxOZD6YiiaLDtrj9xIqDJiRUHW6MeRXmEoSUQud2z49T19sAaggAA/vytEAAAAAVkKD287JOfJ1jYsH2BfKMUC7zH2ELr+XN5x4hyfUg8q7WiNjLisoWb8OozjJYODFH7mPjsHdrRNGcD7Uo8V/+X4UZBTscuGGGL3SAkuoz2e6Q3NQMxb9w+LSlQuNZAfDG9E5HQtxAc4xaRDL27MdOaRzZsuNhI+NN32e6mWh50NpSo5dqYq1LeokPJic4f59UjJcA4kM9pVjRaBe9lP5hogme+3K5yhg2jNXUWhuUMXD8A0Z0YkqYYxM8lsTcErRfOlnyYck3PSkKMnhbOvJQ+tRZlI6vRhy4HVaHmVqpQYPPQXcN05Fsx88MV0UQ00ET7Sn4Vq/OynMZ+XtmBo0gVWppSFNvcm2SjLWfxE8xIhyjeG5ezGonCS8VX2gqyPk3WSJIWSjhsbetFocaOfxhyNh3JVCyTGU1f0yewYf1WqZdcNQjSqt70lP+W0hAD86Y/uFRmObjnwXeGvrpDDVk+n4A8tWlSfuPgRkgeg40GdAPhC0o2zmx6m3QXwQWtWU2ya4TtUAkzdzK8yMpE/j+jFEb5f+afI3lazQQ5EFRwDBL6R83EqAzgNqPHIzytno/MBmfNTdS8HreEi/BgIyXwAWcDUjM7AHLHmhlqjjuUYDaX8QMQHGBADfl/ah2hGkdwimEdfJ47viSfR+v5nQotPVabfbV65mxiegcX1u52i/3rMVA2pkKqmpfPm9+fqsF6ddemIvErHsJ2VQ/vBd3E0KUqy0+PvUfJYFO6YYbFt9xwGN9vN5X91Ew/k3lWwSPEvyGTglbQcofM0TKloeSQ9P0zJ8t3BZZlpQWhsIgsZjZd5j8HISnYqpxnCfyXi2uDzBMrHNZZC3SQeaibWc25R46IBtDW1K1hfRf6PpSsS/LRenkuDBhV0RmFjunRKMRMl1VBoifTmF+YjoO4tLP+FY+OXtx8fgwYoqakmwP2MiygQwRmAx23mKW6xAFPizVLxdruDK/Vqfs8bP1pMdTHAVdPhvXpY80zPS8ncCDWOiyDxFINiA8+Z/hPJza4grT/9vKKsORciTqqvaD0XTdpvT86sjNP9p014z4Q57BxOJ8JGSA1tLdFw0x3zOkgX1KD9b//q/Lv/jIuXdgbq3X9IObvCRmV/Lwj2h8uqTmegaBybDY1KU11fW4kNC8Z3ll4nN1ONwWV7RTQLOKpjo9FoyEYt9Dw24lHDgZa+u8m4P7A76Bhw5TpztvjwXl491ifPo34V2p60pWx/kNrejwk/t0tw6xKt3tFLWzUb7ZBhdBPFqiDzrG+KMocVijb+tNbntxqH0e4uOhmBEssI//qgnfuv6l0Hc/xrHLK+MX5BqYSbuwYPNK8HKVYyuLA1LVkBoLwBXzWwwrdEDtmSbtrrU0Ac1/JLTMtWVF8SaSg2oDgj9oUUbi/+RnvS3kAgr6obV6MgfvaEl7Y4MaU5/35U6XXVhBt1Rd66vMd4oSKp3E0hflKnJOFR+BQWIdIc68HpsUZy5+qMUxqXWQIi04/GR+g1gUDbV7MaOyhEA8Ot53GNwJpZmOXBMbb3l369i4TU3VCXD17bhVyWDVR5W+FvStXX7z1NtvMEf2Y6i+TdPVfc7zROdnz+yIVENyw5nAfMaCMZISDf1dAxmoobB9VGdliHXpr5dn4YoxMY8AaliW5TywY99HWr3ejBCRQ4y/xGMl5I3mAfJrYHXYYSU94QhmWcQsDli7sNM6Tc0ISM7CBQUZGzUh6smlAkFepAQ8xOqWNL8ftcKCW+NNn6qoTESZp4MpDPZVDKQUAs1nkwAHKzkUteztaMKqh7+q7L/iYWOMTYMF13f7qGikR6dbh23NcenQ2sofJn3e7VKYtKUBjS+cX+Bb5loxcLCcrryCnSPthtL4C0QUhyQqwKyTDAJd7RDnsb3wFxuKCGgd0O9ydSwxxIm7W/VPG/6s//hae1DJhLwXoYURKFP7zcr+Q22mudgloJyYrCamzVdwhR2zDHvcKVL/QMKaTe5Xo9Cvj0e4iZMionoFqlrGMGwxFtFdbCFtraaViYYDGrhtZdtg92PkSrNGhCmB4zyI7G2WU2HgeZQ6m5hIpteg1AJ1moIXmvFsIyq7EWt08LvOvcJJgARbyppbSTCT1l0OIoVoVwKdGmsc33wa8Ux8hPv70m/Alctutw/f9fI8ViwaC8u/5vnFOaj45uodJvLqXddvSOyAFAhZc1ewOIRtk3R3TpXAlz9aFqggkjz0wivGLzXN4cz4lTTTkEW2Kk0EiBwfzii892h8PtTb4+udDzc2NSlm1JCQaetbeUEIJFGY7Zde4FJI0ShMmdIfin3E1o2uBCCcG0xTEywFyjNs1X5vhL/EJyEJTgMr47+eRY3ZbZN1YHgeQxJi7hEqCRs9KUwZYk1bpIkHsiatoPLxmUqPdqDrZd4cczHaRbcqLchcWWVk1rvwk2ZwyEKgoyQpKzXl5AFyuTyEJUJQirJbN3ItRFRG+y+9owO8gyMO6lJSjqhUoMqJpfvcie0Yv7UnlgdanUoyXrBiH5erM4TeeZCM/9wRS5RbvdcUxwz1I5Mk+/uEmN0bkO9bHLalKAv0l3333duGPpPRHXmPfjTi2QzIj+6gM9tSW7sD8vYHBZQ2nB9ikI1Z+K4psFr8rCuN3Y236nbVes7lNfomNEJ2CfbaIUR3FB8bKqJ7ZYgk2kpU1e07GTLAcVnYLh8kjVW0WZtF5Im2vodMCE7xfO4aHUeu9M54tSr9SlGmHqbSqrjtI5s5LigsIePs9mBxH7nPiNGACAQhrq7uvUU+ry5y9RZZtS5+I8M1ZzGNEnw6blhu2YEWFPstS+q26BMwdWAdWUZqXFq+uxFQEQ7WZiS9J9IUdVd/p5W1TVL6rOLP2kWgxIC2nw+zQNgK5cdLhSHrXSlpNg0ps4KKPiJ6dV9e7dVGBOxljDYvHUALxAys9lboI+gX5o+eKHmPT+RYvS5YLGE6uDwYA0Bx+F1sRI1qLeTo9JZN7NNrAnfydI96v//8UbPaFW7kz2fkMudFdjBnsLv9WcU3omVsa4TQtKzBfUnHKQMbfBZ+2EyZUTAi+XQNB/iHHR+ftyq4NgUbqPHQJfaeLKaotYjvZZcYuphqqOltYg4MqWoD7DvgNUOcDQ0jRP1Ub/7ZWvmBTjGwY0pN4kYinidUZV60UT3jHI/tiBufkVtt9dRAPVcQqGVDSXHPHHAnvDD3OiXUEIHk07SMhRYkEaDm5jod8PaEOboHLd1A3CE1IkV90BjOIqaDQc5No/WslEkHT6/u+4m2VQa8eT+GHcAi3xeFXf6Kq+ru1PFm9D0PNM9oAdDlx/S69cK0ZQW+vbdzuHGkvlmtzYazyDJzVTON2ssNWFWnAwabZJL02ZnrdxpNVl27INaNWFG/2KR1UwyZ9T0NSnxoYQtowCCjErZ+bSPE2pNZdmoe1YXvMDB+1JjT5N4ap9Sucdc/CVizHXI7Z6LsCN8/qkwtLXXKzK1AVWn3elIBjfcGUV2cChl953grsC2MTvXdvMqkEWJ5VmXwm3op7/Nlh/43Z+2MF+KK2ySIxAL2+P9V8GgPmy6Ru1S5TS2pLHIfvIvXm1UEpFlX/7cZJJaFN+C5r4g6GvdySGy7g9RFTT+N+p8+Tr6J0wwjETmMm4MN5IA8EVYoFof8kfyffCvDZ2aO3+0RD2XfGaTYsz051NM9ZCFo0+ILL4YqfMLtUSUBd2x5SIvpbqD/JS2J26b6nWR5jR34CpLcSoSyCpypzw8u1f62rYbYaIAUDNNbPpcuPTr6WMkW0gPCJyqNmLxtt+AR9b2N5kpSb+GGxPU0mcw5DRgUxPD+kS6LXnzKV2b/zN0YSZoP4JEnsj4+2AcOFMhujVckyYJ6dvJApUPVjWZeG5i8/viQ0QBo8QlEjS2Vtyz5D4/38HXuMUDxneksVBVgf1eAIdOQxJAtv2g5CmpG2/mI2RSoTJuBe8fX+YhlMrzeHEJyr9D8xmSoqMtLEEou/nN3PsB5o0VMVZ7817zr2L/B7Uc0kyjLaoMSHt9/dfGpz4WL7G4gRdK2+HGLm9/Za8j/xe3f7x8aRLhSIFj/B8WiRgHc+9vyZTARXxRIcgPvuEqE/JhmRsLH8CPm7XGAFRqutXlENMWs9iA3QylBwtNIsk5Ys4HdYZwKVeGvMyL+Yb5ws3G/+GK5cQIHp7s1XT0R+DuSqcP+zB6mTjyth0EpkQH8RJs2SwofSn0ZizWeK7A42zELVugdDYcci2qqELZmZMhyrTVWfIvXgBB1U3XGmwEiW+3L0kWNlVpkb3O9IxS/TyUA9XwGdClvNHLW5GvCYY53mQRWdfmp1qyp/wf+5DIdFltrOzacpTr/mgfXTNUa/mhX3lzCKVK8cxM5CbWUtg23hOuMpdxJZ1NbUPmGfYRSEY1/LTvGFHkq6Tei4/qoiZ3BctviqZ6pHK+P7lGCCrN5mJOJ/tVLOYTdx2kWSBSRdYId0Xbzk8U7a/E0312u3fPEaMUpcv4ye+soS76o712tsDoUxopzzjjFf5ELVEQL9UkVhNTISKiOOQ1TdW5lTHD04pSH2uIRN5lzPdQwyBmIMrDSFiUIeFRGP9YaEoCaNTXAXmmGJzIjlTNlfXbgrwEpk1FYBXCFy0e7o/7M2H9DzmiB/hM2c5nIxJF6e97p1K0mfLIT5f6MK2g/w2rmI08ro00uorK8nj3HlILjuipdStqtZAa5SEbodiRTu1/ERXBmRu2U+3K/rQVew1KBxsIdQ6BDDFlfbOH0+hOfBgXNGUJkkCH0ve9Yj1aC4zAGrZZamNfWRe9JCNjIAS4CXPDn+bdMSx0XmQEWYyhwD7mnrwG6XjijIuN3hQx4GqT5iEOsoY/6zODXXJknQHpk+m6hapvaEGz1831yE9hBuy/TJTiuXjfuOM9YROP9F6LHdUOyMCoI+9nq09GZbzDyaPm+5uMXZCb8P8V3qAhMyPNgSRPeaJ7Rw6LFsXROZfA4zlGh13tT4vaQwX9xERkEOieA2fCg1JduKwKUGf4FGruNHJv127RfrAoO2x3Qll58OmutCH7MhJLaltBZMruT+lg4ORSUMi/YJd6Kkqp7O6WXfUciBGiXhwPkOQNmbONvRVNpS5/hN90PhhLbDgXsZN65ntGsrByrm4hMl7NhdE4ZYJfS9Ald8/yb2e7E7gffGXJSOObJnx+Z5LEpTxUFvT4HPIgSRYZ8cCSCjjVQXfwu2n7ioTqKknlPxZJg/lLB7h//uHIEgXo6A8qGyYdEsc3NG7ITJLRKCN3vjwVxVHPV8AWiAwgdxfNhRaREDDG1zMCO7XlCgSZmHuTZdqpDajkO2K8cNKwS27Pxu9txe7ekocsjHyhJYYqnFcfX+ERlLG19JgZX+OUYa/L+Ao/G7WlLj2YO4giEUcEUdbF3eJ/3uprq92V+2opmNMlbpmUNLPmjzCRd4zY9coRoVms7/qGg/i985cib5AOFQ1NMqRYgpi26b6zfYq9KtDzpVjak+npKxZahTUM7I1DFN9CdqSph0G96RxnUFPHzoPxgoVGfCDEZ+5wCasbhJpLIUrbLBWeEA5H6K/Oftbh+AttPkoLjoBTxKpeqSqkyr3e0f7Y2JOz2DAQf75x7zpJZiksUpkkZjA3qZdh8YOwJCUwT+GqVVeOLkyyVQ3TAC+eHoLKGXRU2RR8nOwaehArnINjlzmmwB6tCIZDQci5fs612f5G9LQ+/RjZsATgPgrdNiAJqB7bSLQ7RaHVvdsJVAN7LWrVCIFGWgoMWX6QuKXryQBzRqZoJDbvMq9+2kvedjfv32trUlBthoREhlAFrcyv/8eJf78/SibYNVDj9OSb55w7E6+zFOSd9HFwcTZEQnOvBpLqzJiuAwf9x4r3PFCQkekhyuoQZk22EgntIlu8mWr0Y16kc0LZPbLU27Xxhrqk5kgfYcXozP4Rh+wuAVBmLHk8blf639jkWTqkJDm9PDZ9hyXkl9AaAFF1cCIPAUl/L+Qy0KDdc7rQC4hzXUTLeYJGd3s3wG18dzHDmuW85vYVdgjHOJpZDrl+AjMZsyBxp6as8dDNV6ga6qlRAo6dM4Qu2HhBiyC9HOxTJHU8kZ9JLIEHgg93jpOEkUNOeRqgHHr/23Mi7FDUF7HJg4nvdwGO2AZWcdm/RObVuSGRyrI/I8M9cBAqTY96XFc1psroVtZKTnfnmnl9LRl+W1EIppWYT6VfDygKlIwBVaSsA3rRVp87u2zxu8hk5mHe7wsrRjaXj2kDnJE6sdMtsX2x8rtVeokBm+quKj3RFwmbcJ+Mif/vmbwJX6IrqMiEciG6Qttkhq/zOZg9LK7R085a6KbI0hID+mpbZL/t3ccFNq19LNk20RjjXDLY2/SyBpCSpQ99EEp8rsAKchmL+lqdTNEPqSYMishXuFGD06vao0JB6AyF11AjeGP4IcaQ90ogyNLzv/vSyGoRXEX8Ktst//tn8H8quKSSvnbo8IVhV5uR7ijEk7Z3KExK2oIWyREYhNKUQrx7O6qug4+2RLRw2UglzXb0J/PaoPiTDUBJ67YMzo5xUL+DJqf6BGr6oEmm/xHCgQzDAYPegCsj7q7EZhgUnQOKhpvwS6jFpN9vjG9OJzb43lZyiAJuQ/5iMO3baOHcJhGZKCB1ZE+cMoFkvkzlaw+3E8EnGZ2Hs4yzytnrgSxp8ZZS/DXa+XmwrMoGlpfDVysZ+PPseh7ntG/QwRHta+zi7goBvuk33Sbn3xqoJlap5bBnaRp6AXm5Jda9cxLTTIGA1jHTvPAzDffY+8IS0ZE4YFJZPM9Z1pzbEcsuBxA4vQco3qoSwDKO56mdKupjIkXirR+MjSeh2yiwAFcpYXxxa8aO9T8BmxDUglVvHx1wqt3LXP7kLalWstWfHAoTUwGDOspW0pnXb3Ru3t0fw4wMaxwUIzxBL1XXOjITEZEOA0vVV/QKnPzMuWsZ+M8l0RL/WQVapWpC0HpLxjSRfl40zyoCwQsmVjV1M3Tjbtg/s33W1qILnS2SLwHIj99CBW6VYkQr2idJHuLdq5X1WysbJfQh8ax8Z3A/aUgL72/A7j9uMxhehbW3LPeVq43xkrecjUMy4/qu2e1P/7/H3NXP8n1EEQ9w/sS4E3TFnsvxEMsQCp56PcfxhhCHYzBdBD1xe2NEZnxMpSshA7mWwlb1xmtv63dR6S6P2pVMK9IiGIs7OmK9LnztRb3oS9ut4TS1txZWctpaXyF64iLiTKsVeImUsLa7xmlEclXHkun2tYX1x4ES/f7m1Og40n9xVlQzf6D7v/0lkGNXwv7vpLV/ixHwv5o/lKggWxE+ReOU/Zlrb26xclfMY+LE9lxQXrivKSfD9/poJfVTIZXLpZTbCIX9/H7Bez/44wc5dbiC5HoNw84ZXlTAOG6WgXCvo1u0F3AroenRzSQJyR6s6FZtMm32hfWNow1lWcWQmsiVfaHMVeW9HYOkcqGdfDIdPe0ClT4Lprl9dQulaVsqHHRKavhU75nzXy00ANMbCLOj+YbUAKy85Rfi78efzIHMNBkeHTQ7MwWZZPTOcwZO0zc21Wmf5wCIXbpXLAe4xBuNIAoTpY3VfulIWbVMCmPDsTL7DrBBgLoqMY5od2PVRmka0cdQAAAALwdo8/iUJFc8hYIdpG9Ob4OtQWMTCtt6MSLof6fVS4e0y3wagz/iSDxuQKnzKJXBno3K/3hhXcFq7mnWBYlAL0Y3TtT3pdXIKDzeKAu2R1MFsOs0lmxsLGBhGmcl/33Rbszf0ASQZ04f3+HRnOLKtrjWlGrAy5p5cjYtrtA6vlT/M/win67zEGEa7N+shGPsZgOiK8mPBwAthFWiN0AOFzBwFMGdzUXLC5a+PaXvRdVVs+3+/WoJBZYychZbYNbwJ5CtKqh+qs3eUHjlBqYzJBge8P/4CNqrwlqL3PZxPTx/nqO48F1M8TqGdIAG0FX2krwTKXQ+5GzNSN4avNKiwQqUyEae7L1kuw9lCFsxDEf5ly86+Lzk8ek8CTJC8jBgaRcWP0DVsZuE4/Edqba3MUkwlGeDInx3ZvCGKCIzWr12U+108WVIhWBGWdm3SgnWAqMBDJY+uDyLUN8FXwsXkLd7OGbLBnVPGgRYIkbb3D+7vR2/VzQmvMPNPbI6i+FRW5kMunGOWKjZyWd+lr1r8TDGZAEhS1xb8T0t+bqzt+dWTgvafdqinGbtoJjGeyzguvX56wplV/dFSbY+kmFxvvBeSJw7YZZ+KuerbG5UnD8HhpnYmf9BC8LhS3YBA/ErQlmJqbAz3kO1/Ng2z7FXzE8sNN+QUZ0pIL9avVdvU/wa/zTH8cINPSwecokWBZx6NEQQrq8rq8L7dDVPZ7oqCxv+mRnB5Jzxuu/GSi3THFh8Ysy19DR/MDiEhQQeDc1gY5s7WCqypn98fTpURrbmCkAd9k82OJSW79ywNkK3KM8kQv3G9UE7LBzYAscbhg+6iA6O7sTw48m6b5AIKvNnNGfksLbdalwYIVhlBEdJ0jGEFyaoSWz3ELiAuoPx5MS4/B8DS6tBXCINjXD7bV3GLdmsZPIy5wftZyrlRN7ThUuW52WL5fxPmOMe3FWhlK8OKQC/1T5jmVpjDmhPjiSn2oDRC7Nq9sp7R6zXjo/z0J8eEgR5WrlqRma53iPbA++rw/lMjtTZfI3cVkbavpN9qc83sZKIaMOxck4g+4MHvX4LKBeHIenDMBRvl5TjMyYZnPFIQrdfhwVbVv9ZEcf7QSuNKurOtH15lgeM/UEvDpkUVURgRk+tiqp2AMvX8oCxAaUMYY7hAttSb2I4SQrU/OAUVJROmNKuIV/HcJ0zod+oFPkyIBqcTXA40lx0lgH3hAGLbWpDLhe5U57kVvLCRnqLUERKDoW81YLrO67LN+leuzu66RwP/oDriy6BvqXNWnqBFM8MAI1zg1dAYk8zIeVLASGzbq9owK0uTlY6lCQXdZxvka+nnLOC13EZB1V0Vu0PPC/LDo1GUTckJV1OTxuT4a1k3pjOMHmLMP7aLS5tRjbsvZQooCKhYEq8LuE74rwdZewx3V6v69l4lyJtGBEBOmJhxRMiS0cScwkeBgIfUvFEo2zlJsQqHWu8gLodv7xOY2qW51ZeavXJtCW/Hn/lh9L3B10GK2GNNTn822Nlway72gtaCA+/OCDjeM94pFuJWTp3YhGuI5E+ZuGtHHOVDdryjtLhhrV5SF0U5TWxmm3bovQC2/ZAxMmrC5jBw9iTD7vH+pY2HcFNG7VGa8UF8pqca1yKxkVnBDWHZLZZ/tlkJjjp5y0rIClo2OA9D1VyvpZ4QgeYQDFcGC81FxKhUBfsVbY6+qy2tfALHhvrkqezEax7dlbc7Etq4WT835apRgVBDbeMvwHMNsSpXiu9epP9f7TMFn87kgVh2ne1ZLMBWBMtGpLST+hb1Z+hG7CrxXWzcRXBpT2s2AdfbQ5YWqoPGyh5rRWVhaTf0MyV37Oy/QxRxFdVRyP3p/AYrqc4+K3iX7a/EXsF6R2dj8cLepeqx253ONvS8SqxsFRxLcNS55rJkK84VKRLoOCajon7tQ9E+E9togKVV7hd9BuyFUj1UZFIJXWp91JSfKUPgY1nae23Pu2+6bCEvO8U2UXymlOe38hVb6GBD4jpWyN6sGljZowk3DnRyLCrvgFBwQfp2TEBGW8ULwM4mi35D1YyaLZ2U5QTOF1IqYqP4ewSnhGhW/E09mH5yNRm5psq373jbKzbTR247CPcsIHYPelcSnnZmbUfdyvVfg660eJ9E1xV62sa+CqpxstVr+YohNWIXrspyQEMEPTj/oJqvJPDGbxeTJSzAKyJTee40iPSQ3XE8M0emFFXpkWjeYjNUtRhHFAYNI79wJYNQFU1btiPiRUV7Xv5tN1Dw8jYBgEI//v/OKumu80sUnr+OuytlsMXmID5lJYbIH8O6AwDdFtE4enV5wR0pjQs5nZe8NxY4mYxbBjpqCVpAOvOK/kD/DuS8jwSVVwZqM77Gg/DKd6wn/WKvgGXW8LyhHVRj4JhOFf5u6mWJC3P7A5kCvqmStJhKfz3Bd5zUNxD2ln0ojc+Y6WYlv0f+q/cMMwOG1/bYZQZiuzTphqkx33sd31CH3CMq6l9iobqdAE7TBpUjWtRplAmQhWWk0QgMkRlSB7E8CnAgAjJ+ZhGaINx2NLqK46TJ/GV6fKUdhLPex1iJiFh7h/stq/gjlmtWEWtqWm/sKL8WDDHnlO6+9VpwFADgllyqM9wsAbKsBbIcuTPyVidIvMoFjlI9ZMjtEmufXIi57g8z4/UgO7gVMl8vIUCcOZc4zK+xgdZ1AQaMFrX1yA77qyAJikSN8LbXj+ogv+oSpy5Ehl0ML0I/gEj4AuNjC6dJpUbNIoQWM9HdpMVGHR5D8R89w8pJ8TXnNbXkrE3MqzIaJVBQCfcdGsucJBTc7+G6I7qz0kwpgSI82AL4QUmVH2TJR8aG+ef43xygP25bZOXWBCsZtUdQvBRE3ceYYigEC3cVpAS9n68UgLp3d3r0Mw0x47rK0xcwP0sdFeJInJu3JzVrIBH4qNunpxgpG5xAdvZlrA0JNykmdMiBkdjJtoVfSIsAAGoe0KvBmaC6fqfR8OrAqg9IE8/YhWw8ijfv3Tdd171fHak2mDuhW7vGe6l+P7EQ1d1v/HZLm1P9HUEogFQ6VZlHkqBSb1pG9W4DXgjcKj3HaWSm0FNnvWjIOBqATMg0OebSEeWqn0vHeJ2XY9sPb36ku21YXWOD5h3uEBRDHnM+FkM+MQ5jMb6C0jW2+xLyaSvKF36v5DmDD07E+1JFQfEO15dloRxFaaVooAW/oDP8pZIh7eVpPzIx89uWh5xHsahMiWICXciV364ETkPncZwnMq7x+oTWaSRsjJ99q1xZ7b6m3KBqfoXvh2OPBS5FBywJl9+/IF4Z/sAL+2lF5EcbHpwUBWTFZX/DajlxAyJp8mBKsgS1xKxsNZvJe59DuPmo/1tVwy2ThkyjvNJC5aahLdJzfK/9+yq4qN/nhu9+msntRJt/2jiKWOIWk2FvOIA61RcZ07vOGr4wQ4fdfwIdvn3b07IeLUdfFe3D38Hh5hUnH2blF8VN1ukE/qAyoZZ6wc2LKB9W3sXp7Gms0ihy128RTy9PMRYFjE1AtJw9+rnHLEzLIqqeb5AJRcGjMhhGxQMuaA52nuYNuYuy3PalEbpNwp7UONtmdS4O9WL2tXBd5zOO50v4GKz+pN/CnexSiORlEY3QMWnInBSUKlFIW89wgzP9mg4k+6Lb0cHYMU/DSglbwmm3EQsL9QPcvhoV4SGRfkeBw1Xnnam1FkcsImK7zKtgbN48+hFBN1P+ikBFVBGdgZNseWUhIy6rulwh4BaWZ3S3aizD8qLDag2m0Un1gJkyfBOjmLfKdz5v5bjviw30DHaaAfee0d5JHHhjtPregbG/sVsrRKgi66fr+d/oqbpfZkN/3pG8JHefWfyGgbdP6o+wyDHXiy6cmxGJEzb+XZCGo7Yt2+01bZS7rRM0xAsJzYjQbJbSolYyFLAvTEhs6tS9JCA5JoB/pHTkfvH/to32PMvFYvwbfoW8R2mrhGaUkbt0vwVfkI3NlQqTbRoTONA3K16pnQofVN4wvLcNndykdKNMTk0C8mIVVBxFY3zRwkBU4i75ix7ZpjTRLbgkQ9YG5YTEdz8ztN3rE7qVdj/SGGErTx+oKrTeMVB2sFtA00m9oAgKPK8JKFA3uwYzDFuuSAbhHp9Pum0j2yBhiTgdCNW+8Hjo7ZWRVvPpwvO42vxjRxRrem4aUenEcHRCA5fiGvBi+hlU/OB/tCj106LT3lBkYEPyQrDjYasydepUt9l3TvHeOqOIECN3EvLJU/zAe5LNyaRJzQbm3ms7hcbENu/saeJz455P/J1eBA77Nm0RmyIEodqkKP5EXmUR/y0INa2T5+q/3HsZ/0phazjw494GCy/Q67Mbz+djGkQ1T9z0avuGhRkcbgAra6mDQjXuwUYiwg/GnBgMMm8w/dyZXvFgqHeQQVYStBxld65zoO2TN+Wqf2uvB1KnuGyLDdInVoudeX+T/DbEMtl5gTBzlcktuvXrJn2tGScQAZIlt3za3f+CQA1bBspiOy/wLJyVkvaIBWv7R7Kk30NgWAGwZnV+AgjZc2Kew4pS1YbzjzyUDTlvbrLb04ZjgVTtE/Cl1SWYxThzNFvmtfX8kOyq0xmTgu+Izvqw1djakgrECrahrq+czEWnz97vo8PuKRMvTQ9mDcdHofEfdQw/AwniQbtjaEG4DDSQhVhbiO8CPvxs0TKxL3myHMB2craRL2gAwP7s34XKaG6cRapjwjb2kgCSzLn3DPwemJuDSkYgW+AduGZOkwKCh2OxLeoS0ShuR2RveYpf1bd1wY5tDdeOGj+97DfR4ewqZTnJReLRIUa+dFEp2o/w7VdQ6Rhy+iaWRW0kE8KMj3NkxVIlMFCRmeKk3ORnenA1eugnphWxGv1r7i5dnsM3M6ltLoJwrfTAD7mb5ram0EfxVcFwPyR021kxrs8Odn1PTYLmFtP6QJuf9aFOKPPa+jmzxXV4xzuHumSIy9/8O5l8KeeOJAoIL9RB3SjTQ8ycPAfxhKAqe1I9r0SwceJ6cA7i7d+rJXbWmWG5rRMBVnXUWLfAhvIhL/HR56NOgTW1Tu6FhiFvbcVzi1BGyHE3VILeziu1qAVqqzGpfrQXRDIaQsLnD5JgGic+Xhm4Pm9yzM9rsd9GJfnWa6OldJjiubQNrPjAqkGWR0SXrJDcbgxi2joytWO2avLjfceApV7/YEF0UcW4H5eJcdWebXablXVBoLAKibWckMlKTdtTO4C8LyPisjqvNVWVZBSe3vcm1eUzrQbpuYjkumKmxzATF4rcDaK1vDQp/Fcj8+oVUWYTtp9OTZZc3VtjbTxz2OKsBbDDnQjLtBo2/bwbKd90IsJ3LKpFRO5e3+GfMM3Adf3GDFKDQq4Cwpz0hbC3b4sjwXdayiivVTnIciD5gAwohGR85Ag7x0stS1IWd+HT7W/N20KkFMJ96lwYn5yoqnJakqhG65BbTOfD0xMKiFlYaFrtUMYHXHyjh0TZWZ3DA69/LinT3gAZj/RM0UGTFeJzl8A6TOAl6TchQ6JBN7M/TG+vMlBqycIfHrLOwFgN2G15uugCsvqtQTDEtx5EYjuKyi5GEUhty0G/SSV5GsxvexpEtIgkFt7TyiB53hKWLH8YyzEcfw/Woh8Fo1wgOHZz/MBeT9G9HV3zsxO2XVd6ChkqtzoEOIyu32I6WtjOjCCxz4poiiQxnjZe8JPsfPTsMdzWAnmTyhvVMdVYHGD/wlT28t3f9Au78NNHz5o+i4Q90V3ZITTWErYgkdNMRxACgAiltzcScpNkzBOcWL2oPnw4ulPR3txfF5SCBaYt/wY5jJC1+svQltHd1498bFLXBT8C5WY6kqCRazQd88r/Hwr9SgnGrgWwbj6caBDuyfa701bWt2MbKCwnJ9UpnwvQZi0CJFoJf9/+0JT4CKVCvIxtH14/NbjpCNitCAldV2Nsvj99YmoKQS4KU0xt4yyJOTBygamggs9HGgp5fCYArQ5FfFeZkhtLoOuagl4vyT5/1fhJeHq1KnLZY+661AtPxWum4UKDXA6G7YW2F1r0e2zrUS/+ujgs33tCZ7wNW0EK/TNSUR0aAel4m96JD/MNkKfwP0CkhdVeET/EKCX6hXE0Z5JP9AtsG3xLz8aqE6hI2uIvsCAhSMKN8Fi7w/bftHJqBrrSdGfEvpxy8vptGR0I2OFlZn0L+st0gideKJCDPEgkSomUeMYJny4yBrieolfshBaONLmVaSDthLlqtKjVWh288UIAc5UgpeGIeSi8wHkUWoKOSF/YqMqP/0vE7YNxpRvRgtfYaVA5EVhB0YU0SbBM5gFMYilstMtQ/8bVOGwGwuRWhgwxQa1+HZ7Z+WF2FDi2CujSnTaxgTZjyGnIruyIPd11oj+I6enxc0q4pOCAKbrgxiDrrwQlZrAmiZWTROwJHoJCoFmBpbnUNyHGbbnOKn6IujgAlMolL/ae7O1CNGtr0DNX30FcCwlb8bYqjVPkyaWw0GBx3mqR1uuqgOmVZ2VG/WE5wmFSrK/2rRSRO7/Cx4OQJK/wucENUe4T62UBvAt4AhnwCRQo8N6Zd05gZWQ7jBXXqZu478xkxr27Vw2JRnyKjWLiEdExA+6t1IxV+mdUuuatqhs/XrlDAjI7ygaNilZrA7dbyftAzkXNRDNGwxdCnqLxx0Zop5XlnAVSPOqstIGJ4OpfPKPRh237gZ+y7nRhTRJsEi8E8BEjwWENUx8V1UtbWZO2TjbVisWoKN0EnHrD9aR/NJBZi4brIoIiUpuugMfqyHN252QcXEzoR16RDBfzIxyCtHPAtsDjydbnwkkDEln3bKWcKP9IAW3paw9yjBFDrFp/PLcIX7ASVoVjH7tuQML+fMkLJPsugvr4V1lY1p6cLNr5bY+jfpxvzx/soqgQzlEa0G/rZ2D3YE1ya4rLQ4pi98IVtutae+C5jOWgMc/+4qTGFMbmNhZeQ9bJx9z5DKM0WbbcYmwMPQBMWIfDAh5Gw1Jni6+dyOnsE3YJtDBwCVnb5noZq+DnfPgVHpGoYpDDV58h8YVDWJoMx+ENl9zs8TVLdCQgMOHBAZiOjijn0XwGWRzXIQVyNO3g5eNBTCk/Nq0qO8otlmAJSauHEzKqsMp5C1/feAPgJ4AbYXRHqTTQkOS5T5rfY5HukzchdnLltZMbfHwUYK/pwWBa9ilw/R5WlMhKE7Udw173wR7d50RhWmOy7Htj37sDjC+6buUaYG9OZSXmueBTcFt8xC4HcOWfZXYE5XReL8MOx+o6lSq9YFeK+pEcjc7WyccZjk+TPRqaRacBKGyiL0Rc9miNx0W6F9J9pQk+GS+NHHX33XITtKGUtYjy29VYMGoejE7UCzg/B763qrvjIYXfuniWcyIq0OgJtRbKXDSx3TEB5myg1EsiRJlTWqAo1YUOO/pJRy/jQ6pfaM2Nsb42w/QGtf/5OexpSfLKNqNz9kd4s7eAatJGtB6W9o8vRp2cDjSsGRlo+M359SPIu91zcgzoWv7IE1eeUWFsOLVZxyc/RRVI1ilgDa8zYEhS2blSSwWefvuII2sDbV8u/UMpQmyV4gcHQstpgjo93izHb4aiuSsLzpWVSr+jji8RCd2+Fi4NWGRXkItQLLSjY9zvm28a86kDYIjUz4dBBfFHd0a5zCmpvoh65+9myH4PKC1DU8Q3q6lp5bTRZsr58w4PqNtIZ7ARp2l/RhTkNgV5+zGfEXUPySfoIEd02tAs9SYn7peJUbqdQR2yCHCqTp7CmJOHs95NR+dcScBm8QoK58M5DOhEnTkZSd99pTFF36gFE23W1BGdWnYf/lrD/gN3WrnvLXmw7UmnhNpl7sZsjf3xzFFymcP5HzVCl8uVT34M07gB8gKZJRy/uRtkm2R0iysrPS3WyylvNxouxeI7PuWcBcb5ntRKCM6C4DORE8t2/nHEhubGk6KoSK1IRu3E48mPh5cb3a9uLbr7n/eyH7EmSab1I172yPudLyTHYkp18jtpUIiUEsruycKXrKwOgdCvQHQf6FASlHsIGeO2ysNMnwgSdmdrqI1v+k3D2nnwXpoOcjohWIG/YyNHOGpgxqCVizZ2xLtOP/bSJTiiBZbmZ6XdAnNOMQSghHHd97AMle0oTys43ZCuqaTw8w/Pz5X1RWA8lAwwj8HPyy1eW8uVruf48MIDf8XPoXf/rqjjPSbcp5YTaV6W4egX4swP0rkRM7KtpJ2bhEyTIJQuXCi9myuYvRfMZ4JwaIw5tDFpR2cGKpJ8X7MLVoulKLmll0VXmDSvtIW3hE0vrcXlwP3LnxjmO8CK0LGAlf8uKVigpgKwfoz6hS8fzRUWWQV/6TwXff/kynpbrC5LVJK620iAjvc00NR4c+0+9CtDtVMR/z1O8HiiwtANgvlqdl3rvGx6cHPv3sR524dW5SaBpKEjtmjRK7aq6u+i21bgcnpxNLiN0lq1RLjVyZzPgIwCfARLGUq42+Yw/3dQPhsCmwlPY0UAgsf/aWQyAXkXvb17tCEx7fKmolzeHPMelNRK60so1ce2TwkY2Hof9/4Hy7TC9nZ7VSc+F2I9SFuZIJYWqwNSGeOGDUXbGMruj+U2xP29BS2h/Zfke76x8igBqXzLaFS43e55/PSzsgVjVsjllNVjCwNoZ0xpaCLfW6elnfCTjCP8Mwn2goxFM5y4gV6YBRfxvQ5vqEE7tvC5gCdSYhdjTz8N5CBYNnUVw0OCgfJ9PoG+/Ecg9QRWkSst1XX44Tq5cKALtEe5nyDuYBQtIGMr4FDBApajDfkrglZVUXRQQ4Xn9/lWZcOM5PHMzXA4tt0VA5MdWY7E5jJSp7S9Hhg8rQK6HbYC8ffHNM+xLQD9yjKSRQ9EtrTiOENu4ew1Vo+DLea6Ne9TEUi5VzLajkkRDcrhGKwngyuIq8XGH+EVBo3OSPdACICVMTyvYfy0Awstjgq3/q3bVE+WXVfgs65uiIQK+fhdTpQZzDzSzXjaWXAOCylXlrE4H8hGOLgtQ1oipMChRnCZiCnId9AHFEK7H2qWjDPt2vLysunMYMJBMRiLkownp5K51XDXD4zkiAVNL3MEz6S8ZPnYSIxe4xTjv/6FqxPG3NGLniB5n5picbj4qynmbR1IVWFOa39te5CxtDjr9owUfiJcfaMDTYCder9A0MzUtFkgs9SZSOjkwE2tVv3q17FYSKcp+QZo8v2MfCGTuXfC026X9JVMNwr1Xxngzlkg1XVHpzhgkRxe59I1YCPbBg/r7vGKUG8qXb+ReCLukH2jcMv+HtvTjrNko6YFpMMGRzZaiKn1KvTaWwJ5WZMjthpmBLwcaJL/DIpbo21XA5eJj+Q+3zMmDxvsngzEtLeLYYNYVLfxV6dMtmVXK6glLUPk17v3YZx5fPwpqfiDiKsLqUGaaVtd1RBoIA1Dd1PjGZKSCvVPRnG2Fa6qednOkM71hMd9MG0lPPp0XBlAWT7WeMj6IUKpkBkHCLZcADFRdsnPBlPeT/qEVOB5dAH0AJxeC7qlZCjSJq8YPHXKd4S00mjnBXbvs0A2dGSRG045wliDtw1/+B/+aNllRo3i7GwJ804hcbETT6yiUGpIDVj1Lllsp9ScgmZisWvskoRAudO+Re04DY/MbkPmF2BYTFwSEuqBGv0wefXgfw0KMi7ieP5zK9r8NmJP6TcL1IerJJBgUJOtgGQa6SLzPqnAW3DH4ssSwswLOum1PLdL05WFvysK1uCh2oHvyo4hP9ISvEKqLd+ICCZN8gmIK43BSANKNpfDwU0AK0Qpjl7CwKx+kMgAeT/Jk7JSOMOfVg1r5uDyQtPTJG3Z1ACsB41sCREBoLC95/c8BxNwDs2XQyOqFn1Pz/3ztqpSPOwMMjpkQ/QZppR0Fst8vydAWV2J7tma3iZkZGBx5VD/tBzpn23SpCYN2UgQ/c0EFLPnpR9e98tmpZni/ZXICBB2MSKEUUTdYZMMqvTEhF+Zwo3IIbfrfZ/Iiqxo59syyH6kMTk2L62im2thWVllXe5JDDkqC3cMQ5Is6Jd6Hugkc9N9Jytug8IQMdTaPKY9fWMVefE1SZnrqchPIQUFy5t/N4po904AAexH+P38P7H3zWTpz5PWVqrSeIuuE2+Ug1iGh/jxLg0F+NUmy4JibV7SKbAzxUmAdHHJ80admkhfQfFVaPsHll7VxkPotpQO6MPUH5DhPjKLXK/9SDJR+AbzIndqYJNjIfzLWzKDmf8d7OBljXzGLNIjMqwK2a+Q5K8T8kWs/UYyP6jfo+dUEeQFeWa8Tip9wUTEyKvn+LQ86YXOWNIrg1WprCj+7bhpbFvb1EuTukkD/c7WyK+fb2nhU2vJGndDQGbkW7VrhploJgbdhqgVv7F/6AWEOZHRlDh83GK79IzDb7Q/Iw+EDubgyV8g35tH55lCmgIJn+J8DU92+iReQITrNja5dC+Yn//LrphwvOtwir2HxN/xZp13Mfy/wF5STSGIRlOv06UKJycO6PW+5ngWV6XFl3mXaOPzjIK/jNplcYv2glP9hUJY41DFpLd9XPnvug0f7sWbqaLIVQzeP8FkRjasLcgwv4S9jrPSy0JRvHPmApQnf+C61FkTetNlyNE9Ipd0Nna3d6dCEo30KMi1ooTltyK7AzTmrz/RmNmSUj8UV664XWP2/TDKdKx9jejFLdrVG8626y2oVOABGjYfYbNJDF1ZM8GnJZtzp3sTQWUGHQ6aJSu+fsL/dPz3NLQs1bCwfO1Kf5LQfGozzKKS0OwXW2JxLemPZM4spCNs+zG6TjT0QAmeA1U1I5jW8ixj8vHfRScsnju/kbjWjro/FqonnMjd0hbswFYGQRIpzZbePnRiQSP5risLp/7RoMc5Rx49A6n6OMPFv/UG/lWze5Y6BzeVBMdf31F/jSv4evjLhw6iyONiawh2f4EQfiCHO+2MPtdTXcKO1EkqvcVrPtF1AM9Bpwnkfg8GvhDWS68/Twn38PNrriaUI/02MiepFBUCNw92Jx83P3/RKf4tD0FzliVXN1mWSqGB71RlcVcFb1lUlBApCP/rUxMG1FxwMpi/XRe+3NnDceKi6TP1hp4jAqVZ9CfacaNib+ZGygwTSEuK8tguV5e56MIebtz4+d4v/LNcH5ta0PaoNimnHSptupkd6xPKaePpAmO9SCIRHkuq87r0qzmaBbBE4x3DyjXwYljVZesy4z+QeoM1Yhff66JLrkQgzbCnUpTYsI57U7g8UVR/4wDqkbqCZAevfyQVPnfSdflcd3DoBPtGba48AP2kt/j924bFV/jyEPJ3/hSqv6/y85vwVlEBDuNJUE8wncvN2Kxqj5dotosPA71xqUEzcxn57v1kTBhUNvS+b29vhelsx1i36IRu8d0lHyHuQdYHzgbvMhKUOVALqg0gXPi6wOMA0h4/SQV5X/rGOx170/SIlrgNmfVYf/UHP0r+4Hc89a+Y9qa3SGgpcAAmjm1S3bXpltlxeP/lIlqXh4i91SdCdkRd3Bn9KjTKkQBOcFXX/ppIpEofDc06c2Fx2vGXHeZzLB4r44x1luEYwC1iJgtfz6wI0wWSgQzwW1n3JD6nPqiWyU6lIuY7LnI6j+UVZnXLh/fIxJ92Np0nzZBzaeT411AyyQcFAb29s3v6ajpKWQSc4hwTxOB72hvikLLx4h4X2RXuzxd5kyvXaSeNWWNSWfhOvh9/DWCQ5eiaL+9KIGV/OxaJBW6uRNysqb2dwKVksVn5JyLSShHAiusipxl/FigTU0ldLe/CrdCVa7nYpZtNE11MTneyx6BRVuaRu/A278U+hG/ms+QNe/X9FWdlQj9x5rwuScHyKxNCGjpIWn1CLgAACgUTg/ASPS/OsTLJ58dznY+M3lRANSmNd+KO8cYKWFa2hW/ELcY6lKOpJOyA8jpvFIHp99BcLg7DAEA65LecmMv67gxb+6/qA/y9a8tsGej1xRVBS+p/fI/yY6qyu8QfOkwVXqSTZIvE/xjGXcAjLpjATNTJr5bIiWdusp0YQwXmfsdp9yk3zZH90pgalT5oyg66Xw8G1YfphJ/H+znJbpZg78Xkt0vw3SmqvjGKDsxGREChSGWhBpC7Ec7XhE7YWrMwhGIaiLyCgWjQEvot92AAAAAADEuczCYkILCKs6iWM+XlcIvSmhqpqfgwbb6d6WjXY77xhBqD1fadTNwOHlVcx/3oqsJHNwCmx5N6cWFSbY8seoQitiYQPI5KWNeSxP8EfWO+J8J5ijDGlN0FJRjcgoFUpZDFizwayjUGThwHcDHArdDUpiXsqTauzi8e/80Twh9q6eNKjNkUmbwN0vCtfotMHGH9R2ib70xFnGQoIp3UOygtCnMQaen31QAAAAAAAAKJKlLaWvsD7lCkIVOU8GQs2I2R1aLwfMpxXM6wMSvanEtxNVj2mhE42JhNMkdmn3+mbqojw4n8SJQND0B8nxIHm5kKMciVAWlvuLroI7GRAXYksC64GHeyvr6YkPCZu2KcNWdvIe8NLkSdYo2FvXKpsbG5pJEeNNtlKLejF89mQnwB6fEO7wIsPdag26pi6SK5PnO1e1D4OYKVcNoySXOEO7QRrb/Ju2jwAAAAAAAAGD66h5tTFHctoxXyIhOHI+6FT0Q3veNhMAzM9TL2Q6QMTAaaN7MFA1J/zSyouch71SL4tq+ePi2TnJHQlApDGKWN5KsQIzNg+tm/DFQtx1zXLfbham9+A/DxJlHXuUjF93V0p+K+oJtxifgjYVARmP4Gj0zwerD4SlS2UMtRcs6lyzAsStB1sVesCQLjHVnMF5Qp5tYfMi13+EWf0diEcT5gAAAAAAAAAAHhg/gUuAPaMA0ljCnrEtx568bVCVNHmanZl229sp5tYTkrc1C6bFZxzwO10ZV3vP8NybAC1oMr/SPiILGvs2xwEyQy6ceLtVlMVgzlB7minQBy/X6ONnh9WSRUe2vIZV1KpniEsHtiINOdpsggqLzXo8YtSyoxrd7zfcPQM5ZEJWt5qbnwUw2pyFJEeMSkFd6XJ3YpPO7R7POXWUpGe2EU7iVZWqvpKkAAAAAA=";
// Language: follows Home Assistant, regional variants use the base language, all others English.
const TK_I18N={
  "en": {
    "l_title": "Title",
    "l_subtitle": "Subtitle",
    "l_show_image": "Show device image as background",
    "l_image_url": "Custom device image (URL, optional)",
    "l_scale": "Size (kiosk: 1.2 – 1.5)",
    "l_compact": "Compact view (small portrait display)",
    "l_confirm_actions": "Confirm reboot/shutdown",
    "l_display_entity": "Display (brightness)",
    "l_keyboard_entity": "On-screen keyboard",
    "l_kiosk_entity": "Kiosk mode",
    "l_theme_entity": "Theme",
    "l_url_entity": "Page URL (text entity, page selection)",
    "l_temperature_entity": "Processor temperature",
    "l_cpu_entity": "Processor usage",
    "l_memory_entity": "Memory usage",
    "l_packages_entity": "Package updates",
    "l_network_entity": "Network address",
    "l_uptime_entity": "Uptime",
    "l_update_title": "Title",
    "l_update_entity": "Update entity",
    "l_refresh_entity": "Refresh page",
    "l_reboot_entity": "Reboot",
    "l_shutdown_entity": "Shut down",
    "o_auto": "Automatic",
    "o_on": "Always",
    "o_off": "Never",
    "s_general": "General",
    "s_control": "Controls",
    "s_system": "System",
    "s_update": "Update",
    "s_actions": "Actions",
    "h_image_url": "Empty = built-in TouchKio default image.",
    "h_compact": "Automatic: in the TouchKio kiosk (Electron) on a narrow portrait display, e.g. Raspberry Pi 7\" in portrait.",
    "subtitle": "Kiosk control",
    "update_title": "App update",
    "default_dashboard": "Default dashboard",
    "view": "View {n}",
    "home_page": "Home page",
    "custom_url": "Custom URL",
    "page": "Page",
    "edit_url": "Edit URL",
    "select_page": "Select page",
    "week": "week",
    "weeks": "weeks",
    "day": "day",
    "days": "days",
    "hours": "h",
    "minutes": "min",
    "pkg_title": "Available package updates",
    "pkg_note": "Checked hourly. Install on the device:",
    "on_off": "on/off",
    "off": "Off",
    "tap_again": "Tap again",
    "to_confirm": "to confirm",
    "sent": "Sent",
    "install": "Install",
    "running": "Running …",
    "temp": "Temp.",
    "packages": "Packages",
    "network": "Network",
    "uptime": "Uptime",
    "keyboard": "Keyboard",
    "kiosk": "Kiosk mode",
    "theme": "Theme",
    "refresh": "Refresh",
    "refresh_sub": "Reload page",
    "reboot": "Reboot",
    "reboot_sub": "Reboot device",
    "shutdown": "Power off",
    "shutdown_sub": "Shut down",
    "display": "Display",
    "description": "TouchKio control and status with a glass look, optimized for iPhone, iPad and portrait kiosk.",
    "version": "Version",
    "setup": "Select the TouchKio entities in the card settings."
  },
  "de": {
    "l_title": "Titel",
    "l_subtitle": "Untertitel",
    "l_show_image": "Gerätebild als Hintergrund anzeigen",
    "l_image_url": "Eigenes Gerätebild (URL, optional)",
    "l_scale": "Größe (Kiosk: 1,2 – 1,5)",
    "l_compact": "Kompakte Darstellung (kleines Hochformat-Display)",
    "l_confirm_actions": "Neustart/Herunterfahren bestätigen lassen",
    "l_display_entity": "Display (Helligkeit)",
    "l_keyboard_entity": "Bildschirmtastatur",
    "l_kiosk_entity": "Kiosk-Modus",
    "l_theme_entity": "Theme",
    "l_url_entity": "Seiten-URL (Text-Entität, Seitenauswahl)",
    "l_temperature_entity": "Prozessor-Temperatur",
    "l_cpu_entity": "Prozessor-Auslastung",
    "l_memory_entity": "Speichernutzung",
    "l_packages_entity": "Paket-Updates",
    "l_network_entity": "Netzwerkadresse",
    "l_uptime_entity": "Laufzeit",
    "l_update_title": "Titel",
    "l_update_entity": "Update-Entität",
    "l_refresh_entity": "Seite aktualisieren",
    "l_reboot_entity": "Neustart",
    "l_shutdown_entity": "Herunterfahren",
    "o_auto": "Automatisch",
    "o_on": "Immer",
    "o_off": "Nie",
    "s_general": "Allgemein",
    "s_control": "Steuerung",
    "s_system": "System",
    "s_update": "Update",
    "s_actions": "Aktionen",
    "h_image_url": "Leer = eingebettetes TouchKio-Standardbild.",
    "h_compact": "Automatisch: im TouchKio-Kiosk (Electron) bei schmalem Hochformat-Display, z. B. Raspberry Pi 7\" hochkant.",
    "subtitle": "Kiosk-Steuerung",
    "update_title": "App-Update",
    "default_dashboard": "Standard-Dashboard",
    "view": "Ansicht {n}",
    "home_page": "Startseite",
    "custom_url": "Eigene URL",
    "page": "Seite",
    "edit_url": "URL bearbeiten",
    "select_page": "Seite wählen",
    "week": "Woche",
    "weeks": "Wochen",
    "day": "Tag",
    "days": "Tage",
    "hours": "Std",
    "minutes": "Min",
    "pkg_title": "Verfügbare Paket-Updates",
    "pkg_note": "Wird stündlich geprüft. Installation auf dem Gerät:",
    "on_off": "ein/aus",
    "off": "Aus",
    "tap_again": "Nochmal tippen",
    "to_confirm": "zum Bestätigen",
    "sent": "Gesendet",
    "install": "Installieren",
    "running": "Läuft …",
    "temp": "Temp.",
    "packages": "Pakete",
    "network": "Netzwerk",
    "uptime": "Laufzeit",
    "keyboard": "Tastatur",
    "kiosk": "Kiosk-Modus",
    "theme": "Theme",
    "refresh": "Aktualisieren",
    "refresh_sub": "Seite neu laden",
    "reboot": "Neustart",
    "reboot_sub": "Neu starten",
    "shutdown": "Ausschalten",
    "shutdown_sub": "Herunterfahren",
    "display": "Display",
    "description": "Steuerung und Status für TouchKio im Glas-Look, optimiert für iPhone, iPad und Hochformat-Kiosk.",
    "version": "Version",
    "setup": "Wähle die TouchKio-Entitäten in den Karteneinstellungen aus."
  },
  "es": {
    "l_title": "Título",
    "l_subtitle": "Subtítulo",
    "l_show_image": "Mostrar imagen del dispositivo como fondo",
    "l_image_url": "Imagen propia del dispositivo (URL, opcional)",
    "l_scale": "Tamaño (quiosco: 1,2 – 1,5)",
    "l_compact": "Vista compacta (pantalla vertical pequeña)",
    "l_confirm_actions": "Confirmar reinicio/apagado",
    "l_display_entity": "Pantalla (brillo)",
    "l_keyboard_entity": "Teclado en pantalla",
    "l_kiosk_entity": "Modo quiosco",
    "l_theme_entity": "Tema",
    "l_url_entity": "URL de la página (entidad de texto, selección de página)",
    "l_temperature_entity": "Temperatura del procesador",
    "l_cpu_entity": "Uso del procesador",
    "l_memory_entity": "Uso de memoria",
    "l_packages_entity": "Actualizaciones de paquetes",
    "l_network_entity": "Dirección de red",
    "l_uptime_entity": "Tiempo de actividad",
    "l_update_title": "Título",
    "l_update_entity": "Entidad de actualización",
    "l_refresh_entity": "Recargar página",
    "l_reboot_entity": "Reiniciar",
    "l_shutdown_entity": "Apagar",
    "o_auto": "Automático",
    "o_on": "Siempre",
    "o_off": "Nunca",
    "s_general": "General",
    "s_control": "Controles",
    "s_system": "Sistema",
    "s_update": "Actualización",
    "s_actions": "Acciones",
    "h_image_url": "Vacío = imagen de TouchKio integrada.",
    "h_compact": "Automático: en el quiosco TouchKio (Electron) con una pantalla vertical estrecha, p. ej. Raspberry Pi 7\" en vertical.",
    "subtitle": "Control del quiosco",
    "update_title": "App TouchKio",
    "default_dashboard": "Panel predeterminado",
    "view": "Vista {n}",
    "home_page": "Página de inicio",
    "custom_url": "URL propia",
    "page": "Página",
    "edit_url": "Editar URL",
    "select_page": "Seleccionar página",
    "week": "semana",
    "weeks": "semanas",
    "day": "día",
    "days": "días",
    "hours": "h",
    "minutes": "min",
    "pkg_title": "Actualizaciones de paquetes disponibles",
    "pkg_note": "Se comprueba cada hora. Instalación en el dispositivo:",
    "on_off": "encender/apagar",
    "off": "Apagada",
    "tap_again": "Toca otra vez",
    "to_confirm": "para confirmar",
    "sent": "Enviado",
    "install": "Instalar",
    "running": "En curso …",
    "temp": "Temp.",
    "packages": "Paquetes",
    "network": "Red",
    "uptime": "Activo",
    "keyboard": "Teclado",
    "kiosk": "Quiosco",
    "theme": "Tema",
    "refresh": "Recargar",
    "refresh_sub": "Recargar página",
    "reboot": "Reiniciar",
    "reboot_sub": "Reiniciar equipo",
    "shutdown": "Apagar",
    "shutdown_sub": "Apagar equipo",
    "display": "Pantalla",
    "description": "Control y estado de TouchKio, optimizado para iPhone, iPad y quioscos en vertical.",
    "version": "Versión",
    "setup": "Selecciona las entidades de TouchKio en los ajustes de la tarjeta."
  },
  "fr": {
    "l_title": "Titre",
    "l_subtitle": "Sous-titre",
    "l_show_image": "Afficher l'image de l'appareil en arrière-plan",
    "l_image_url": "Image personnalisée de l'appareil (URL, facultatif)",
    "l_scale": "Taille (kiosque : 1,2 – 1,5)",
    "l_compact": "Vue compacte (petit écran en portrait)",
    "l_confirm_actions": "Confirmer le redémarrage et l'arrêt",
    "l_display_entity": "Écran (luminosité)",
    "l_keyboard_entity": "Clavier à l'écran",
    "l_kiosk_entity": "Mode kiosque",
    "l_theme_entity": "Thème",
    "l_url_entity": "URL de la page (entité texte, choix de la page)",
    "l_temperature_entity": "Température du processeur",
    "l_cpu_entity": "Utilisation du processeur",
    "l_memory_entity": "Utilisation de la mémoire",
    "l_packages_entity": "Mises à jour de paquets",
    "l_network_entity": "Adresse réseau",
    "l_uptime_entity": "Durée de fonctionnement",
    "l_update_title": "Titre",
    "l_update_entity": "Entité de mise à jour",
    "l_refresh_entity": "Recharger la page",
    "l_reboot_entity": "Redémarrer",
    "l_shutdown_entity": "Éteindre",
    "o_auto": "Automatique",
    "o_on": "Toujours",
    "o_off": "Jamais",
    "s_general": "Général",
    "s_control": "Commandes",
    "s_system": "Système",
    "s_update": "Mise à jour",
    "s_actions": "Actions",
    "h_image_url": "Vide = image TouchKio intégrée.",
    "h_compact": "Automatique : dans le kiosque TouchKio (Electron) sur un écran étroit en portrait, par ex. Raspberry Pi 7\" en portrait.",
    "subtitle": "Commande du kiosque",
    "update_title": "Mise à jour de l'app",
    "default_dashboard": "Tableau de bord par défaut",
    "view": "Vue {n}",
    "home_page": "Page d'accueil",
    "custom_url": "URL personnalisée",
    "page": "Page",
    "edit_url": "Modifier l'URL",
    "select_page": "Choisir une page",
    "week": "semaine",
    "weeks": "semaines",
    "day": "jour",
    "days": "jours",
    "hours": "h",
    "minutes": "min",
    "pkg_title": "Mises à jour de paquets disponibles",
    "pkg_note": "Vérifié toutes les heures. Installation sur l'appareil :",
    "on_off": "marche/arrêt",
    "off": "Éteint",
    "tap_again": "Encore une fois",
    "to_confirm": "pour confirmer",
    "sent": "Envoyé",
    "install": "Installer",
    "running": "En cours …",
    "temp": "Temp.",
    "packages": "Paquets",
    "network": "Réseau",
    "uptime": "Actif depuis",
    "keyboard": "Clavier",
    "kiosk": "Kiosque",
    "theme": "Thème",
    "refresh": "Recharger",
    "refresh_sub": "Recharger la page",
    "reboot": "Redémarrer",
    "reboot_sub": "Redémarrage",
    "shutdown": "Éteindre",
    "shutdown_sub": "Arrêt",
    "display": "Écran",
    "description": "Commande et état de TouchKio, optimisés pour iPhone, iPad et kiosque en portrait.",
    "version": "Version",
    "setup": "Sélectionnez les entités TouchKio dans les paramètres de la carte."
  },
  "it": {
    "l_title": "Titolo",
    "l_subtitle": "Sottotitolo",
    "l_show_image": "Mostra l'immagine del dispositivo come sfondo",
    "l_image_url": "Immagine personalizzata del dispositivo (URL, facoltativa)",
    "l_scale": "Dimensione (kiosk: 1,2 – 1,5)",
    "l_compact": "Vista compatta (piccolo schermo verticale)",
    "l_confirm_actions": "Conferma riavvio/spegnimento",
    "l_display_entity": "Schermo (luminosità)",
    "l_keyboard_entity": "Tastiera su schermo",
    "l_kiosk_entity": "Modalità kiosk",
    "l_theme_entity": "Tema",
    "l_url_entity": "URL della pagina (entità di testo, scelta della pagina)",
    "l_temperature_entity": "Temperatura del processore",
    "l_cpu_entity": "Utilizzo del processore",
    "l_memory_entity": "Utilizzo della memoria",
    "l_packages_entity": "Aggiornamenti dei pacchetti",
    "l_network_entity": "Indirizzo di rete",
    "l_uptime_entity": "Tempo di attività",
    "l_update_title": "Titolo",
    "l_update_entity": "Entità di aggiornamento",
    "l_refresh_entity": "Ricarica pagina",
    "l_reboot_entity": "Riavvia",
    "l_shutdown_entity": "Spegni",
    "o_auto": "Automatico",
    "o_on": "Sempre",
    "o_off": "Mai",
    "s_general": "Generale",
    "s_control": "Comandi",
    "s_system": "Sistema",
    "s_update": "Aggiornamento",
    "s_actions": "Azioni",
    "h_image_url": "Vuoto = immagine TouchKio integrata.",
    "h_compact": "Automatico: nel kiosk TouchKio (Electron) su uno schermo verticale stretto, ad es. Raspberry Pi 7\" in verticale.",
    "subtitle": "Controllo del kiosk",
    "update_title": "App TouchKio",
    "default_dashboard": "Plancia predefinita",
    "view": "Vista {n}",
    "home_page": "Pagina iniziale",
    "custom_url": "URL personalizzato",
    "page": "Pagina",
    "edit_url": "Modifica URL",
    "select_page": "Scegli pagina",
    "week": "settimana",
    "weeks": "settimane",
    "day": "giorno",
    "days": "giorni",
    "hours": "h",
    "minutes": "min",
    "pkg_title": "Aggiornamenti dei pacchetti disponibili",
    "pkg_note": "Controllo ogni ora. Installazione sul dispositivo:",
    "on_off": "acceso/spento",
    "off": "Spento",
    "tap_again": "Tocca ancora",
    "to_confirm": "per confermare",
    "sent": "Inviato",
    "install": "Installa",
    "running": "In corso …",
    "temp": "Temp.",
    "packages": "Pacchetti",
    "network": "Rete",
    "uptime": "Attivo da",
    "keyboard": "Tastiera",
    "kiosk": "Kiosk",
    "theme": "Tema",
    "refresh": "Ricarica",
    "refresh_sub": "Ricarica pagina",
    "reboot": "Riavvia",
    "reboot_sub": "Riavvio",
    "shutdown": "Spegni",
    "shutdown_sub": "Spegnimento",
    "display": "Schermo",
    "description": "Controllo e stato di TouchKio, ottimizzati per iPhone, iPad e kiosk in verticale.",
    "version": "Versione",
    "setup": "Seleziona le entità TouchKio nelle impostazioni della scheda."
  },
  "pt": {
    "l_title": "Título",
    "l_subtitle": "Subtítulo",
    "l_show_image": "Mostrar imagem do dispositivo como fundo",
    "l_image_url": "Imagem própria do dispositivo (URL, opcional)",
    "l_scale": "Tamanho (quiosque: 1,2 – 1,5)",
    "l_compact": "Vista compacta (ecrã vertical pequeno)",
    "l_confirm_actions": "Confirmar reinício/encerramento",
    "l_display_entity": "Ecrã (brilho)",
    "l_keyboard_entity": "Teclado no ecrã",
    "l_kiosk_entity": "Modo quiosque",
    "l_theme_entity": "Tema",
    "l_url_entity": "URL da página (entidade de texto, seleção de página)",
    "l_temperature_entity": "Temperatura do processador",
    "l_cpu_entity": "Utilização do processador",
    "l_memory_entity": "Utilização da memória",
    "l_packages_entity": "Atualizações de pacotes",
    "l_network_entity": "Endereço de rede",
    "l_uptime_entity": "Tempo de atividade",
    "l_update_title": "Título",
    "l_update_entity": "Entidade de atualização",
    "l_refresh_entity": "Recarregar página",
    "l_reboot_entity": "Reiniciar",
    "l_shutdown_entity": "Encerrar",
    "o_auto": "Automático",
    "o_on": "Sempre",
    "o_off": "Nunca",
    "s_general": "Geral",
    "s_control": "Controlos",
    "s_system": "Sistema",
    "s_update": "Atualização",
    "s_actions": "Ações",
    "h_image_url": "Vazio = imagem TouchKio incluída.",
    "h_compact": "Automático: no quiosque TouchKio (Electron) com um ecrã vertical estreito, p. ex. Raspberry Pi 7\" na vertical.",
    "subtitle": "Controlo do quiosque",
    "update_title": "App TouchKio",
    "default_dashboard": "Painel predefinido",
    "view": "Vista {n}",
    "home_page": "Página inicial",
    "custom_url": "URL próprio",
    "page": "Página",
    "edit_url": "Editar URL",
    "select_page": "Selecionar página",
    "week": "semana",
    "weeks": "semanas",
    "day": "dia",
    "days": "dias",
    "hours": "h",
    "minutes": "min",
    "pkg_title": "Atualizações de pacotes disponíveis",
    "pkg_note": "Verificado de hora a hora. Instalação no dispositivo:",
    "on_off": "ligar/desligar",
    "off": "Desligado",
    "tap_again": "Toque de novo",
    "to_confirm": "para confirmar",
    "sent": "Enviado",
    "install": "Instalar",
    "running": "Em curso …",
    "temp": "Temp.",
    "packages": "Pacotes",
    "network": "Rede",
    "uptime": "Ativo há",
    "keyboard": "Teclado",
    "kiosk": "Quiosque",
    "theme": "Tema",
    "refresh": "Recarregar",
    "refresh_sub": "Recarregar página",
    "reboot": "Reiniciar",
    "reboot_sub": "Reinício",
    "shutdown": "Encerrar",
    "shutdown_sub": "Desligar",
    "display": "Ecrã",
    "description": "Controlo e estado do TouchKio, otimizados para iPhone, iPad e quiosque na vertical.",
    "version": "Versão",
    "setup": "Selecione as entidades do TouchKio nas definições do cartão."
  },
  "uk": {
    "l_title": "Заголовок",
    "l_subtitle": "Підзаголовок",
    "l_show_image": "Показувати зображення пристрою на тлі",
    "l_image_url": "Власне зображення пристрою (URL, необов'язково)",
    "l_scale": "Розмір (кіоск: 1,2 – 1,5)",
    "l_compact": "Компактний вигляд (малий вертикальний дисплей)",
    "l_confirm_actions": "Підтверджувати перезапуск/вимкнення",
    "l_display_entity": "Дисплей (яскравість)",
    "l_keyboard_entity": "Екранна клавіатура",
    "l_kiosk_entity": "Режим кіоску",
    "l_theme_entity": "Тема",
    "l_url_entity": "URL сторінки (текстова сутність, вибір сторінки)",
    "l_temperature_entity": "Температура процесора",
    "l_cpu_entity": "Завантаження процесора",
    "l_memory_entity": "Використання пам'яті",
    "l_packages_entity": "Оновлення пакетів",
    "l_network_entity": "Мережева адреса",
    "l_uptime_entity": "Час роботи",
    "l_update_title": "Заголовок",
    "l_update_entity": "Сутність оновлення",
    "l_refresh_entity": "Оновити сторінку",
    "l_reboot_entity": "Перезапуск",
    "l_shutdown_entity": "Вимкнення",
    "o_auto": "Автоматично",
    "o_on": "Завжди",
    "o_off": "Ніколи",
    "s_general": "Загальне",
    "s_control": "Керування",
    "s_system": "Система",
    "s_update": "Оновлення",
    "s_actions": "Дії",
    "h_image_url": "Порожньо = вбудоване зображення TouchKio.",
    "h_compact": "Автоматично: у кіоску TouchKio (Electron) на вузькому вертикальному дисплеї, напр., Raspberry Pi 7\" вертикально.",
    "subtitle": "Керування кіоском",
    "update_title": "Оновлення застосунку",
    "default_dashboard": "Типова панель",
    "view": "Вигляд {n}",
    "home_page": "Головна сторінка",
    "custom_url": "Власна URL-адреса",
    "page": "Сторінка",
    "edit_url": "Змінити URL",
    "select_page": "Вибрати сторінку",
    "week": "тиж",
    "weeks": "тиж",
    "day": "дн",
    "days": "дн",
    "hours": "год",
    "minutes": "хв",
    "pkg_title": "Доступні оновлення пакетів",
    "pkg_note": "Перевіряється щогодини. Встановлення на пристрої:",
    "on_off": "увімк./вимк.",
    "off": "Вимк.",
    "tap_again": "Ще раз",
    "to_confirm": "для підтвердження",
    "sent": "Надіслано",
    "install": "Встановити",
    "running": "Триває …",
    "temp": "Темп.",
    "packages": "Пакети",
    "network": "Мережа",
    "uptime": "Час роботи",
    "keyboard": "Клавіатура",
    "kiosk": "Кіоск",
    "theme": "Тема",
    "refresh": "Оновити",
    "refresh_sub": "Оновити сторінку",
    "reboot": "Перезапуск",
    "reboot_sub": "Перезапустити",
    "shutdown": "Вимкнути",
    "shutdown_sub": "Вимкнення",
    "display": "Дисплей",
    "description": "Керування TouchKio та його стан, оптимізовано для iPhone, iPad і вертикальних кіосків.",
    "version": "Версія",
    "setup": "Виберіть сутності TouchKio в налаштуваннях картки."
  }
};
const TKLang=(hass)=>{const l=String(hass?.locale?.language||hass?.language||globalThis.document?.querySelector?.("home-assistant")?.hass?.locale?.language||globalThis.document?.documentElement?.lang||globalThis.navigator?.language||"en").toLowerCase().split(/[-_]/)[0];return Object.hasOwn(TK_I18N,l)?l:"en";};
const TKT=(hass)=>TK_I18N[TKLang(hass)];
const ARM_DELAY=600; // Mindestabstand zwischen erstem und bestätigendem Tipp (ms)
const DEF={title:"TouchKio",show_image:true,image_url:"",scale:1,compact:"auto",confirm_actions:true,
  display_entity:"light.touchkio_touchkio_display",
  keyboard_entity:"switch.touchkio_touchkio_keyboard",
  kiosk_entity:"select.touchkio_touchkio_kiosk",
  theme_entity:"select.touchkio_touchkio_theme",
  url_entity:"text.touchkio_touchkio_page_url",
  temperature_entity:"sensor.touchkio_touchkio_processor_temperature",
  cpu_entity:"sensor.touchkio_touchkio_processor_usage",
  memory_entity:"sensor.touchkio_touchkio_memory_usage",
  packages_entity:"sensor.touchkio_touchkio_package_upgrades",
  network_entity:"sensor.touchkio_touchkio_network_address",
  uptime_entity:"sensor.touchkio_touchkio_up_time",
  update_entity:"update.touchkio_touchkio_app",
  refresh_entity:"button.touchkio_touchkio_refresh",
  reboot_entity:"button.touchkio_touchkio_reboot",
  shutdown_entity:"button.touchkio_touchkio_shutdown"};

class TouchkioCard extends HTMLElement{
  constructor(){super();this.attachShadow({mode:"open"});this._raw={};this._config={...DEF};this._sig="";this._drag=false;}
  static getStubConfig(hass){return Object.fromEntries(Object.entries(DEF).filter(([k,v])=>!k.endsWith("_entity")||hass?.states?.[v]));}
  static getConfigForm(){
    const e=(n,d)=>({name:n,selector:{entity:d?{domain:d}:{}}}),t=n=>({name:n,selector:{text:{}}}),x=(name,title,schema)=>({type:"expandable",name,title,flatten:true,schema});
    const T=TKT();
    return{schema:[
      x("general",T.s_general,[t("title"),t("subtitle"),{name:"show_image",selector:{boolean:{}}},t("image_url"),{name:"scale",selector:{number:{min:.8,max:1.8,step:.05,mode:"slider"}}},{name:"compact",selector:{select:{mode:"dropdown",options:[{value:"auto",label:T.o_auto},{value:"on",label:T.o_on},{value:"off",label:T.o_off}]}}},{name:"confirm_actions",selector:{boolean:{}}}]),
      x("control",T.s_control,[e("display_entity","light"),e("keyboard_entity","switch"),e("kiosk_entity","select"),e("theme_entity","select"),e("url_entity","text")]),
      x("system",T.s_system,[e("temperature_entity","sensor"),e("cpu_entity","sensor"),e("memory_entity","sensor"),e("packages_entity","sensor"),e("network_entity","sensor"),e("uptime_entity","sensor")]),
      x("update",T.s_update,[t("update_title"),e("update_entity","update")]),
      x("actions",T.s_actions,[e("refresh_entity","button"),e("reboot_entity","button"),e("shutdown_entity","button")])],
      computeLabel:s=>T[`l_${s.name}`],computeHelper:s=>s.name==="image_url"?T.h_image_url:s.name==="compact"?T.h_compact:undefined};
  }
  connectedCallback(){window.addEventListener("resize",this._onWin);
    // Messung erst im nächsten Bild: vermeidet "ResizeObserver loop"-Fehler, wenn die Messung selbst die Höhe ändert
    if(!this._ro)this._ro=new ResizeObserver(()=>{cancelAnimationFrame(this._raf);this._raf=requestAnimationFrame(()=>this._measure());});this._ro.observe(this);this._mainEl=null;this._watchMain();this._measure();try{document.fonts?.ready?.then(()=>this._measure());}catch(_){}}
  // Kompakt: explizit (on/off) oder automatisch im TouchKio (Electron) bei schmalem Hochformat – z. B. 7"-Display hochkant bei Web-Zoom 1,25 (384 × 640 CSS-Pixel)
  _compact(){
    const m=String(this._config.compact??"auto").toLowerCase();
    if(m==="on"||m==="true")return true;
    if(m==="off"||m==="false")return false;
    const w=window.innerWidth,h=window.innerHeight;
    return /Electron|TouchKio/i.test(navigator.userAgent)&&w<=520&&h<=760&&h>w;
  }
  _onWin=()=>{if(this._built&&this._compact()!==this._wasCompact){this._sig="";this._update();}};
  // Auch die Inhaltshöhe beobachten (Umbrüche, nachgeladene Schrift), damit die gemeldete Zeilenzahl nicht veraltet
  _watchMain(){const m=this.shadowRoot.querySelector("main");if(!this._ro||!m||this._mainEl===m)return;if(this._mainEl)this._ro.unobserve(this._mainEl);this._mainEl=m;this._ro.observe(m);}
  disconnectedCallback(){window.removeEventListener("resize",this._onWin);this._ro?.disconnect();cancelAnimationFrame(this._raf);}
  // Voreingestellte Entitäten gelten nur, wenn es sie gibt (auch vor dem ersten Zustand, laut Register); selbst eingetragene immer
  _resolve(){
    const h=this._hass,r=this._raw,c={...DEF,...r};
    if(h)for(const k of Object.keys(DEF))if(k.endsWith("_entity")&&(r[k]===undefined||r[k]===null))c[k]=h.states?.[DEF[k]]||h.entities?.[DEF[k]]?DEF[k]:"";
    this._config=c;
  }
  setConfig(c){this._raw={...c};this._resolve();this._sig="";this._built=false;this._noImg=false;this._update();}
  set hass(h){this._hass=h;this._resolve();if(!this._pages&&!this._pagesBusy)this._loadPages();this._update();}
  get hass(){return this._hass;}
  getCardSize(){return 10;}
  // Feste Höhe: min_rows = max_rows = rows, damit sie im Layout-Editor nicht verändert werden kann (Breite bleibt frei einstellbar)
  getGridOptions(){
    const r=this._minRows||Math.ceil(((this._compact()?540:700)*this._scale()+8)/64);
    return{columns:12,min_columns:4,rows:r,min_rows:r,max_rows:r};
  }
  _scale(){return Math.min(1.8,Math.max(.8,Number(this._config.scale)||1));}
  // Schriftstufe nach Breite (14/15/17/19/22 px ab 0/400/600/800/1000 px) mit Hysterese von ±12 px:
  // Ändert eine Scrollleiste die Breite um wenige Pixel, kippt die Stufe nicht hin und her (sonst schwingt die Höhe mit)
  _applyTier(){
    const hc=this.shadowRoot.querySelector("ha-card"),w=this.clientWidth;
    if(!hc||!w)return;
    const T=[0,400,600,800,1000],S=[14,15,17,19,22],H=12;
    let t=this._tier;
    if(t===undefined){t=0;for(let i=1;i<T.length;i++)if(w>=T[i])t=i;}
    else{while(t<T.length-1&&w>=T[t+1]+H)t++;while(t>0&&w<T[t]-H)t--;}
    this._tier=t;
    hc.style.setProperty("--fs",S[t]+"px");
    // Spaltenwechsel (ab 560 px drei Aktionen nebeneinander, bis 340 px zwei statt vier Kacheln) ebenfalls mit Hysterese
    const step=(on,at)=>on===undefined?w>=at:on?w>=at-H:w>=at+H;
    this._w560=step(this._w560,560);this._w341=step(this._w341,341);
    hc.classList.toggle("w560",this._w560);hc.classList.toggle("slim",!this._w341);
  }
  _measure(){
    this._applyTier();
    const card=this.shadowRoot.querySelector("ha-card"),main=card?.querySelector("main");
    if(!main||!this.clientWidth||this._pkgOpen)return;
    const cs=getComputedStyle(card),hs=getComputedStyle(this);
    const h=main.offsetHeight+parseFloat(cs.borderTopWidth)+parseFloat(cs.borderBottomWidth);
    const rh=parseFloat(hs.getPropertyValue("--row-height"))||56,gap=parseFloat(hs.getPropertyValue("--row-gap"))||8;
    this._minRows=Math.max(1,Math.ceil((h+gap)/(rh+gap)));
  }

  _s(id){return id&&this._hass?.states?.[id];}
  _e(v){return String(v??"").replaceAll("&","&amp;").replaceAll("<","&lt;").replaceAll(">","&gt;").replaceAll('"',"&quot;").replaceAll("'","&#039;");}
  _more(id){if(id)this.dispatchEvent(new CustomEvent("hass-more-info",{bubbles:true,composed:true,detail:{entityId:id}}));}
  _n(id){const s=this._s(id),n=Number(String(s?.state??"").replace(",","."));return Number.isFinite(n)?n:NaN;}
  _bad(s){return!s||["unavailable","unknown",""].includes(s.state);}
  _f(id,opt){const s=this._s(id);if(this._bad(s))return"—";try{if(this._hass?.formatEntityState)return this._hass.formatEntityState(s,opt);}catch(_){}if(opt!==undefined)return String(opt);const u=s.attributes?.unit_of_measurement;return`${s.state}${u?` ${u}`:""}`;}
  _val(id){
    const s=this._s(id);
    if(this._bad(s))return{value:"—",unit:"",num:NaN,text:true};
    const txt=this._f(id),m=String(txt).match(/^(-?[\d.,\s]+?)\s*([^\d\s.,].*)?$/),num=parseFloat(String(s.state).replace(",","."));
    if(m)return{value:m[1].trim(),unit:(m[2]||s.attributes?.unit_of_measurement||"").trim(),num,text:false};
    return{value:txt,unit:"",num:NaN,text:true};
  }
  _tone(id){
    const s=this._s(id);if(this._bad(s))return"neutral";
    const d=id.split(".")[0],v=String(s.state).toLowerCase();
    if(d==="light"||d==="switch")return v==="on"?"primary":"neutral";
    if(d==="update")return v==="on"?"warning":"success";
    return"neutral";
  }
  // Grad Celsius für die Farbschwellen, auch wenn Home Assistant °F anzeigt
  _celsius(id){const n=this._n(id);return/F/.test(this._s(id)?.attributes?.unit_of_measurement||"")?(n-32)*5/9:n;}
  _lvl(n,w,e){if(isNaN(n))return"primary";return n>=e?"error":n>=w?"warning":"primary";}

  // force: auch während der Regler bedient wird zeichnen (Nachfrage, Paketliste) – der Regler behält dabei seinen Stand
  _update(force){
    if(this._drag&&!force)return;
    const c=this._config;
    const ids=Object.keys(c).filter(k=>k.endsWith("_entity")).map(k=>c[k]);
    const sig=JSON.stringify(c)+ids.map(id=>{const s=this._s(id);return s?`${s.state}|${s.attributes?.unit_of_measurement||""}|${s.attributes?.brightness??""}|${s.attributes?.installed_version||""}|${s.attributes?.latest_version||""}|${s.attributes?.in_progress??""}|${s.attributes?.update_percentage??""}|${s.attributes?.supported_features??""}|${Array.isArray(s.attributes?.packages)?JSON.stringify(s.attributes.packages):""}|${(s.attributes?.options||[]).join(",")}`:"-";}).join("§")+TKLang(this._hass);
    if(sig===this._sig&&this._built)return;
    this._sig=sig;this._render();
  }

  // Vorhandene Dashboards und ihre Ansichten aus Home Assistant laden (einmalig, danach im Cache)
  async _loadPages(){
    if(!this._hass?.callWS||!this._config.url_entity)return;
    this._pagesBusy=true;
    const T=TKT(this._hass);
    const pages=[];
    try{
      let list=[];
      try{list=await this._hass.callWS({type:"lovelace/dashboards/list"})||[];}catch(_){}
      const dashes=[{url_path:"lovelace",title:T.default_dashboard},...list.filter(d=>d.url_path&&d.url_path!=="lovelace")];
      for(const d of dashes){
        let views=[];
        try{
          const cfg=await this._hass.callWS({type:"lovelace/config",url_path:d.url_path==="lovelace"?null:d.url_path});
          views=(cfg?.views||[]).map((v,i)=>({title:v.title||v.path||T.view.replace("{n}",i+1),path:v.path||String(i)}));
        }catch(_){}
        // Auto-generierte oder nicht lesbare Dashboards: nur die Startseite anbieten
        pages.push({title:d.title||d.url_path,url_path:d.url_path,views});
      }
    }catch(_){}
    this._pages=pages;this._pagesBusy=false;
    this._sig="";this._update();
  }
  _base(){
    try{const u=this._s(this._config.url_entity)?.state;if(u&&!this._bad(this._s(this._config.url_entity)))return new URL(u).origin;}catch(_){}
    try{if(this._hass?.hassUrl)return this._hass.hassUrl("/").replace(/\/$/,"");}catch(_){}
    return location.origin;
  }
  _pageOpts(){
    const base=this._base(),T=TKT(this._hass);
    return(this._pages||[]).map(p=>({group:p.title,items:p.views.length?p.views.map(v=>({label:v.title,url:`${base}/${p.url_path}/${v.path}`})):[{label:T.home_page,url:`${base}/${p.url_path}`}]}));
  }
  _pagePicker(){
    const T=TKT(this._hass),c=this._config,id=c.url_entity,s=this._s(id),cur=!this._bad(s)?String(s.state):"";
    const norm=u=>{try{const x=new URL(u);return x.pathname.replace(/\/+$/,"")||"/";}catch(_){return String(u).replace(/\/+$/,"");}};
    const groups=this._pageOpts();let found=null;
    for(const g of groups)for(const it of g.items)if(cur&&norm(it.url)===norm(cur))found={g:g.group,l:it.label};
    const sub=found?`${found.g} › ${found.l}`:(cur||"—");
    const opts=(found||!cur?"":`<option value="__cur" selected>${T.custom_url}: ${this._e(cur)}</option>`)+
      groups.map(g=>`<optgroup label="${this._e(g.group)}">${g.items.map(it=>`<option value="${this._e(it.url)}"${cur&&norm(it.url)===norm(cur)?" selected":""}>${this._e(it.label)}</option>`).join("")}</optgroup>`).join("");
    return`<div class="panel row pick"><span class="chip"><ha-icon icon="mdi:web"></ha-icon></span><span class="ut"><b>${T.page}</b><small>${this._e(sub)}</small></span><button class="edit" data-more="${this._e(id)}" aria-label="${T.edit_url}"><ha-icon icon="mdi:pencil-outline"></ha-icon></button><ha-icon class="chev" icon="mdi:chevron-down"></ha-icon><select data-page="${this._e(id)}" aria-label="${T.select_page}">${opts}</select></div>`;
  }
  _tile(icon,id,label,tone,bar,text,act,override){
    const v=text?{value:override??this._f(id),unit:"",num:NaN,text:true}:this._val(id);
    const b=bar&&!isNaN(v.num)&&v.unit==="%"?`<i class="bar"><u style="width:${Math.max(0,Math.min(100,v.num))}%"></u></i>`:"";
    return`<button class="tile tone-${tone}" ${act==="pkgs"?`data-pkgs="1" aria-expanded="${!!this._pkgOpen}"`:`data-more="${this._e(id)}"`} aria-label="${this._e(label)}: ${this._e(v.value)} ${this._e(v.unit)}"><span class="chip"><ha-icon icon="${icon}"></ha-icon></span><span class="lbl">${label}</span><span class="val${v.text?" txt":""}"><b>${this._e(v.value)}</b>${v.unit?`<em>${this._e(v.unit)}</em>`:""}</span>${b}${act==="pkgs"?`<ha-icon class="chev" icon="mdi:chevron-${this._pkgOpen?"up":"down"}"></ha-icon>`:""}</button>`;
  }
  // Laufzeit in passender Einheit: "42 Min", "5 Std 12 Min", "2 Tage 3 Std", "3 Wochen 2 Tage" (TouchKio meldet Minuten)
  _uptime(id){
    const s=this._s(id);if(this._bad(s))return"—";
    const n=Number(String(s.state).replace(",","."));if(!Number.isFinite(n)||n<0)return this._f(id);
    const f={s:1/60,sec:1/60,min:1,h:60,d:1440}[String(s.attributes?.unit_of_measurement||"min").toLowerCase()];
    if(!f)return this._f(id);
    const T=TKT(this._hass),t=Math.floor(n*f),d=Math.floor(t/1440),h=Math.floor(t%1440/60),m=t%60;
    if(d>=7){const w=Math.floor(d/7),r=d%7;return`${w} ${w===1?T.week:T.weeks}${r?` ${r} ${r===1?T.day:T.days}`:""}`;}
    if(d>0)return`${d} ${d===1?T.day:T.days}${h?` ${h} ${T.hours}`:""}`;
    if(h>0)return`${h} ${T.hours}${m?` ${m} ${T.minutes}`:""}`;
    return`${m} ${T.minutes}`;
  }
  // Liste der verfügbaren apt-Updates (Attribut "packages": [{name: version}, …])
  _pkgList(){
    const a=this._s(this._config.packages_entity)?.attributes?.packages;
    return Array.isArray(a)?a.flatMap(o=>o&&typeof o==="object"?Object.entries(o):[[String(o),""]]):[];
  }
  _pkgPanel(){
    const T=TKT(this._hass),list=this._pkgList();if(!this._pkgOpen||!list.length)return"";
    return`<section class="panel pkgs"><header><b>${T.pkg_title}</b><span>${list.length}</span></header><div class="plist">${list.map(([n,v])=>`<div class="prow"><span>${this._e(n)}</span><b>${this._e(v)}</b></div>`).join("")}</div><small>${T.pkg_note} <code>sudo apt update &amp;&amp; sudo apt upgrade</code></small></section>`;
  }
  _toggle(icon,id,label){
    return`<button class="tile tone-${this._tone(id)}" data-toggle="${this._e(id)}" aria-label="${this._e(label)}"><span class="chip"><ha-icon icon="${icon}"></ha-icon></span><span class="lbl">${label}</span><span class="val txt"><b>${this._e(this._f(id))}</b></span></button>`;
  }
  _select(icon,id,label){
    const s=this._s(id),opts=s?.attributes?.options||[];
    return`<div class="tile sel tone-primary"><span class="chip"><ha-icon icon="${icon}"></ha-icon></span><span class="lbl">${label}</span><span class="val txt"><b>${this._e(this._f(id))}</b><ha-icon class="chev" icon="mdi:chevron-down"></ha-icon></span><select data-select="${this._e(id)}" aria-label="${this._e(label)}">${opts.map(o=>`<option value="${this._e(o)}"${o===s.state?" selected":""}>${this._e(this._f(id,o))}</option>`).join("")}</select></div>`;
  }
  // Slider-Panel für die Display-Helligkeit (Licht, in %)
  _slider(icon,id,label){
    const T=TKT(this._hass),s=this._s(id),a=s?.attributes||{},on=s?.state==="on";
    // Während der Bedienung gilt der Stand des Reglers, nicht der gemeldete
    const cur=this._drag?this.shadowRoot.querySelector("input[data-slider]"):null;
    const val=cur?Number(cur.value):on?(a.brightness!=null?Math.round(Number(a.brightness)/255*100):100):0;
    const live=(cur?val>0:on)?`<b>${val}</b><em>%</em>`:`<em>${T.off}</em>`;
    return`<section class="panel sl tone-${this._tone(id)}"><div class="slh"><button class="chip" data-toggle="${this._e(id)}" aria-label="${this._e(label)} ${T.on_off}"><ha-icon icon="${icon}"></ha-icon></button><span class="at"><b>${label}</b><small>${this._e(this._f(id))}</small></span><span class="slv">${live}</span></div><input type="range" data-slider="${this._e(id)}" min="0" max="100" step="1" value="${val}" style="--p:${val}%" aria-label="${this._e(label)}"></section>`;
  }
  // Zustand der Aktionen (Bestätigung offen / wird gesendet / gesendet) liegt in der Karte, nicht im Element – so übersteht er neue Werte
  _actState(key){return this._acts?.get(key)?.state;}
  // Der bestätigende Tipp zählt erst nach einer kurzen Pause, sonst löst ein Doppeltipp sofort aus
  _tooFast(key){return Date.now()-(this._acts?.get(key)?.at||0)<ARM_DELAY;}
  _setAct(key,state,ms){
    if(!this._acts)this._acts=new Map();
    clearTimeout(this._acts.get(key)?.timer);
    if(state)this._acts.set(key,{state,at:Date.now(),timer:ms?setTimeout(()=>this._setAct(key,null),ms):0});else this._acts.delete(key);
    this._sig="";this._update(true);
  }
  _act(icon,id,title,sub,danger,confirm){
    const T=TKT(this._hass),st=this._actState(`press:${icon}:${id}`),arm=st==="arm",sent=st==="sent",s=this._s(id),off=!s||s.state==="unavailable";
    return`<button class="act${danger?" danger":""}${arm?" arm":""}${sent?" sent":""}${st==="busy"?" busy":""}" data-press="${this._e(id)}" data-act="${icon}"${confirm?' data-confirm="1"':""}${off?" disabled":""}><span class="chip"><ha-icon icon="${icon}"></ha-icon></span><span class="at"><b>${arm?T.tap_again:sent?T.sent:this._e(title)}</b><small>${arm?T.to_confirm:sent?"":this._e(sub)}</small></span></button>`;
  }

  async _call(domain,service,data){try{await this._hass.callService(domain,service,data);return true;}catch(_){return false;}}
  async _press(btn){
    const id=btn.dataset.press;if(!id||!this._hass)return;
    const key=`press:${btn.dataset.act}:${id}`,st=this._actState(key);
    if(st==="busy"||st==="sent")return;
    if(btn.dataset.confirm&&this._config.confirm_actions!==false&&st!=="arm"){this._setAct(key,"arm",4000);return;}
    if(st==="arm"&&this._tooFast(key))return;
    this._setAct(key,"busy",10000);
    const d=id.split(".")[0];
    const ok=d==="button"?await this._call("button","press",{entity_id:id}):d==="script"?await this._call("script","turn_on",{entity_id:id}):await this._call("homeassistant","toggle",{entity_id:id});
    this._setAct(key,ok?"sent":null,2500);
  }
  async _install(id){
    if(!id||!this._hass)return;
    const key="install:"+id,st=this._actState(key);
    if(st==="busy"||st==="sent")return;
    if(this._config.confirm_actions!==false&&st!=="arm"){this._setAct(key,"arm",4000);return;}
    if(st==="arm"&&this._tooFast(key))return;
    this._setAct(key,"busy",10000);
    const ok=await this._call("update","install",{entity_id:id});
    this._setAct(key,ok?"sent":null,4000);
  }

  // Ereignisse einmalig am Schatten-DOM: die Elemente darunter bleiben bei neuen Werten bestehen oder werden ersetzt, die Bedienung bleibt gleich
  _bind(){
    if(this._bound)return;this._bound=true;
    const r=this.shadowRoot;
    const slider=e=>e.target?.matches?.("input[data-slider]")?e.target:null;
    r.addEventListener("click",e=>{
      const x=e.target.closest?.("[data-more],[data-pkgs],[data-install],[data-press],[data-toggle]");if(!x||x.disabled)return;
      if(x.dataset.more!==undefined)this._more(x.dataset.more);
      else if(x.dataset.pkgs!==undefined){this._pkgOpen=!this._pkgOpen;this._sig="";this._update(true);}
      else if(x.dataset.install!==undefined)this._install(x.dataset.install);
      else if(x.dataset.press!==undefined)this._press(x);
      else{const id=x.dataset.toggle;this._call(id.split(".")[0],"toggle",{entity_id:id});}
    });
    const end=()=>{clearTimeout(this._dt);this._dt=setTimeout(()=>{this._drag=false;this._update();},600);};
    r.addEventListener("change",async e=>{
      const x=e.target;
      if(x.matches?.("select[data-select]"))this._call("select","select_option",{entity_id:x.dataset.select,option:x.value});
      else if(x.matches?.("select[data-page]")){if(x.value!=="__cur")this._call("text","set_value",{entity_id:x.dataset.page,value:x.value});}
      else if(slider(e)){
        const id=x.dataset.slider,v=Number(x.value);
        await this._call("light",v===0?"turn_off":"turn_on",v===0?{entity_id:id}:{entity_id:id,brightness_pct:v});
        end();
      }
    });
    r.addEventListener("input",e=>{
      const sl=slider(e);if(!sl)return;
      this._drag=true;clearTimeout(this._dt);this._dt=setTimeout(()=>{this._drag=false;this._update();},8000);
      const T=TKT(this._hass),v=Number(sl.value),live=sl.closest(".sl")?.querySelector(".slv");
      sl.style.setProperty("--p",`${v}%`);
      if(live)live.innerHTML=v===0?`<em>${T.off}</em>`:`<b>${v}</b><em>%</em>`;
    });
    // Während des Ziehens keine neuen Werte einsetzen (sonst springt der Regler); Sicherung nach 8 s, falls das Loslassen nicht gemeldet wird
    const start=e=>{if(!slider(e))return;this._drag=true;clearTimeout(this._dt);this._dt=setTimeout(()=>{this._drag=false;this._update();},8000);};
    ["pointerdown","touchstart","mousedown"].forEach(ev=>r.addEventListener(ev,start,{passive:true}));
    ["pointerup","pointercancel","touchend","touchcancel","mouseup","focusout"].forEach(ev=>r.addEventListener(ev,e=>{if(slider(e))end();},{passive:true}));
    // Eigenes Bild nicht ladbar: Adresse merken und das eingebaute Bild zeigen (error steigt nicht auf, daher in der Capture-Phase)
    r.addEventListener("error",e=>{
      const im=e.target;if(!im?.classList?.contains("bgimg"))return;
      const src=im.getAttribute("src");
      if(src===EMBEDDED_IMAGE_URL)this._noImg=true;else(this._badImg||(this._badImg=new Set())).add(src);
      this._sig="";this._update();
    },true);
  }
  // Formularwerte folgen nach einer Bedienung nicht mehr ihren Attributen – deshalb ausdrücklich auf den gemeldeten Stand setzen
  _syncControls(){
    const r=this.shadowRoot;
    r.querySelectorAll("input[data-slider]").forEach(sl=>{const v=sl.getAttribute("value");if(sl.value!==v)sl.value=v;});
    r.querySelectorAll("select").forEach(x=>{const i=Math.max(0,[...x.options].findIndex(o=>o.hasAttribute("selected")));if(x.selectedIndex!==i)x.selectedIndex=i;});
  }

  _render(){
    const T=TKT(this._hass),c=this._config,sc=this._scale(),has=id=>!!(id&&String(id).trim());
    const up=this._s(c.update_entity),ua=up?.attributes||{};
    const ver=ua.installed_version?(ua.latest_version&&ua.latest_version!==ua.installed_version?`${ua.installed_version} → ${ua.latest_version}`:`${T.version} ${ua.installed_version}`):"";
    const pk=this._n(c.packages_entity);
    const ist=this._actState("install:"+c.update_entity);
    const canInstall=up?.state==="on"&&((Number(ua.supported_features)||0)&1)===1,busy=ua.in_progress===true||(typeof ua.in_progress==="number"&&ua.in_progress>0);
    const upAct=busy?`<span class="pill static tone-primary"><i class="dot"></i><b>${ua.update_percentage!=null?`${this._e(Math.round(Number(ua.update_percentage)))} %`:T.running}</b></span>`
      :canInstall?`<button class="pill inst${ist==="arm"?" arm":""}${ist==="busy"?" busy":""}" data-install="${this._e(c.update_entity)}"><i class="dot"></i><b>${ist==="arm"?T.tap_again:ist?T.sent:T.install}</b></button>`
      :`<span class="pill static"><i class="dot"></i><b>${this._e(this._f(c.update_entity))}</b></span>`;
    const tiles=[
      has(c.temperature_entity)&&this._tile("mdi:thermometer",c.temperature_entity,T.temp,this._lvl(this._celsius(c.temperature_entity),70,80)),
      has(c.cpu_entity)&&this._tile("mdi:cpu-64-bit",c.cpu_entity,"CPU",this._lvl(this._n(c.cpu_entity),75,90),true),
      has(c.memory_entity)&&this._tile("mdi:memory",c.memory_entity,"RAM",this._lvl(this._n(c.memory_entity),80,90),true),
      has(c.packages_entity)&&this._tile("mdi:package-up",c.packages_entity,T.packages,isNaN(pk)?"neutral":pk>0?"warning":"success",false,false,this._pkgList().length?"pkgs":"")
    ].filter(Boolean);
    const info=[
      has(c.network_entity)&&this._tile("mdi:ip-network-outline",c.network_entity,T.network,"primary",false,true),
      has(c.uptime_entity)&&this._tile("mdi:timer-outline",c.uptime_entity,T.uptime,"primary",false,true,"",this._uptime(c.uptime_entity))
    ].filter(Boolean);
    const ctl=[
      has(c.keyboard_entity)&&this._toggle("mdi:keyboard-outline",c.keyboard_entity,T.keyboard),
      has(c.kiosk_entity)&&this._select("mdi:fullscreen",c.kiosk_entity,T.kiosk),
      has(c.theme_entity)&&this._select("mdi:palette-outline",c.theme_entity,T.theme)
    ].filter(Boolean);
    const acts=[
      has(c.refresh_entity)&&this._act("mdi:refresh",c.refresh_entity,T.refresh,T.refresh_sub,false,false),
      has(c.reboot_entity)&&this._act("mdi:restart",c.reboot_entity,T.reboot,T.reboot_sub,false,true),
      has(c.shutdown_entity)&&this._act("mdi:power",c.shutdown_entity,T.shutdown,T.shutdown_sub,true,true)
    ].filter(Boolean);
    const pill=has(c.display_entity)?`<span class="pill static tone-${this._tone(c.display_entity)}"><i class="dot"></i><b>${this._e(this._f(c.display_entity))}</b></span>`:"";
    const custom=typeof c.image_url==="string"?c.image_url.trim():"";
    const src=custom&&!this._badImg?.has(custom)?custom:EMBEDDED_IMAGE_URL;
    const cls=[this._pkgOpen?"scroll":"",(this._wasCompact=this._compact())?"compact":"",this._w560?"w560":"",this._w341===false?"slim":""].filter(Boolean).join(" ");
    const content=`${c.show_image!==false&&!this._noImg?`<img class="bgimg" alt="" src="${this._e(src)}">`:""}<main>
      <header class="head"><div class="title"><span class="chip big"><ha-icon icon="mdi:tablet-dashboard"></ha-icon></span><div><h1>${this._e(c.title)}</h1><p>${this._e(c.subtitle??T.subtitle)}</p></div></div>${pill}</header>
      ${has(c.update_entity)?`<div class="panel row upd tone-${this._tone(c.update_entity)}"><button class="rm" data-more="${this._e(c.update_entity)}"><span class="chip"><ha-icon icon="mdi:update"></ha-icon></span><span class="ut"><b>${this._e(c.update_title??T.update_title)}</b><small>${this._e(ver||this._f(c.update_entity))}</small></span></button>${upAct}</div>`:""}
      ${acts.length?`<section class="foot n${acts.length}${acts.length%2?" odd":""}">${acts.join("")}</section>`:""}
      ${ctl.length?`<section class="ctl">${ctl.join("")}</section>`:""}
      ${has(c.url_entity)?this._pagePicker():""}
      ${tiles.length?`<section class="tiles">${tiles.join("")}</section>`:""}
      ${this._pkgPanel()}
      ${info.length?`<section class="two">${info.join("")}</section>`:""}
      ${has(c.display_entity)?this._slider("mdi:brightness-6",c.display_entity,T.display):""}
      ${c.update_entity||acts.length||ctl.length||c.url_entity||tiles.length||info.length||c.display_entity?"":`<div class="panel setup">${T.setup}</div>`}
    </main>`.replace(/>\s+</g,"><").trim();
    const card=this.shadowRoot.querySelector("ha-card");
    if(card&&this._built){
      // Nur Geändertes setzen; die Elemente bleiben bestehen
      card.className=cls;card.style.setProperty("--s",sc);
      tkMorph(card,content);this._syncControls();
    }else this.shadowRoot.innerHTML=`<style>${TouchkioCard.css}</style><ha-card class="${cls}" style="--s:${sc}">${content}</ha-card>`;
    this._bind();
    this._built=true;
    this._watchMain();
    this._measure();
  }

  static get css(){return`
    :host{display:block;width:100%;height:100%;container-type:inline-size;
      --txt:var(--primary-text-color,#111);--mut:var(--secondary-text-color,#777);--pri:var(--primary-color,#03a9f4);
      --ok:var(--success-color,#4caf50);--warn:var(--warning-color,#ff9800);--err:var(--error-color,#f44336);
      --line:color-mix(in srgb,var(--txt) 12%,transparent);--fill:color-mix(in srgb,var(--txt) 5%,transparent);--fill-hi:color-mix(in srgb,var(--txt) 10%,transparent)}
    *{box-sizing:border-box;-webkit-tap-highlight-color:transparent}
    button{font:inherit;color:inherit;cursor:pointer;touch-action:manipulation;text-align:left;border:0;background:none;padding:0}
    /* Hintergrund, Rand, Radius und Blur kommen vom Theme (z. B. Frosted Glass) */
    ha-card{--s:1;font-size:calc(var(--fs,14px)*var(--s));height:auto;min-height:100%;overflow:visible;color:var(--txt);-webkit-user-select:none;user-select:none;-webkit-touch-callout:none}
    /* Nur bei aufgeklappter Paketliste scrollt die Card selbst; am Listenende wird die Geste an die Seite weitergereicht (kein overscroll-behavior:contain) */
    ha-card.scroll{height:100%;overflow-x:hidden;overflow-y:auto;scrollbar-width:none;overscroll-behavior-y:auto;-webkit-overflow-scrolling:touch}
    /* Schriftgröße (--fs) wird in _applyTier() mit Hysterese aus der Breite gewählt (kein Kippen an den Stufen → keine Messschleife mit der Scrollleiste) */
    main{padding:calc(16px*var(--s));display:grid;grid-template-columns:minmax(0,1fr);gap:.6em}
    .tone-primary{--t:var(--pri)}.tone-success{--t:var(--ok)}.tone-warning{--t:var(--warn)}.tone-error{--t:var(--err)}.tone-neutral{--t:var(--mut)}
    .panel{background:var(--fill);border:1px solid var(--line);border-radius:1.1em}
    .chip{--t:var(--pri);flex:none;display:grid;place-items:center;width:2.1em;height:2.1em;border-radius:.65em;background:color-mix(in srgb,var(--t) 18%,transparent);color:var(--t)}
    .tone-neutral .chip{--t:var(--mut)}.tone-success .chip{--t:var(--ok)}.tone-warning .chip{--t:var(--warn)}
    .chip ha-icon{--mdc-icon-size:1.3em}.chip.big{width:2.8em;height:2.8em;border-radius:.85em}.chip.big ha-icon{--mdc-icon-size:1.7em}
    .pill{display:inline-flex;align-items:center;gap:.5em;min-height:2em;padding:.15em .8em .15em .6em;border-radius:999px;color:var(--txt);background:color-mix(in srgb,var(--t) 16%,transparent);border:1px solid color-mix(in srgb,var(--t) 40%,transparent)}
    .pill b{font-weight:600;font-size:.9em;white-space:nowrap}
    .dot{width:.6em;height:.6em;border-radius:50%;background:var(--t);box-shadow:0 0 .55em .05em color-mix(in srgb,var(--t) 70%,transparent)}

    .head{display:flex;align-items:flex-start;justify-content:space-between;gap:.6em;min-height:4.6em}
    .title{display:flex;align-items:center;gap:.7em;min-width:0}
    h1{margin:0;font-size:1.7em;font-weight:600;line-height:1.1;letter-spacing:-.01em}
    .title p{margin:.25em 0 0;color:var(--mut);font-size:.9em}

    .tiles,.two,.ctl{display:grid;gap:.6em}
    .tiles{grid-template-columns:repeat(4,minmax(0,1fr))}.two{grid-template-columns:repeat(2,minmax(0,1fr))}.ctl{grid-template-columns:repeat(3,minmax(0,1fr))}
    /* kompakte Kacheln: Symbol oben, darunter Bezeichnung und Wert – damit vier Messwerte in eine Zeile passen */
    .tiles .tile,.ctl .tile{grid-template-columns:minmax(0,1fr);grid-template-rows:auto;min-height:0;padding:.55em .5em .55em .6em;row-gap:.2em;align-content:start;justify-items:start}
    .tiles .chip,.ctl .chip{width:1.75em;height:1.75em;border-radius:.55em}.tiles .chip ha-icon,.ctl .chip ha-icon{--mdc-icon-size:1.1em}
    .tiles .lbl,.ctl .lbl{-webkit-line-clamp:1;white-space:nowrap;max-width:100%;text-overflow:ellipsis}
    .tiles .val,.ctl .val{margin-top:.1em;max-width:100%}
    .tiles .val{flex-wrap:wrap;column-gap:.25em;row-gap:0}.tiles .val b{font-size:1.25em;overflow:visible;text-overflow:clip}.tiles .val em{font-size:.78em}.ctl .val b{font-size:1.05em}.tiles .val.txt b{font-size:1.05em}
    .tiles .bar{margin-top:.35em;width:100%}
    .two .tile{min-height:0;padding:.55em .7em;grid-template-rows:auto auto}.two .val{margin-top:.25em}.two .val b{font-size:1.15em}
    .tile{min-width:0;min-height:5.6em;display:grid;grid-template-columns:auto minmax(0,1fr);grid-template-rows:auto 1fr;column-gap:.55em;align-items:center;padding:.75em;
      background:var(--fill);border:1px solid var(--line);border-radius:1em}
    .tile:active,.act:active,.row:active{background:var(--fill-hi);transform:scale(.985)}
    @media (hover:hover){.tile:hover,.act:hover,.row:hover,.chip:is(button):hover{background:var(--fill-hi)}}
    .tile:focus-visible,.act:focus-visible,.row:focus-visible,.pill:focus-visible,.chip:focus-visible,.sel:focus-within,input[type=range]:focus-visible{outline:2px solid var(--pri);outline-offset:2px}
    .lbl{font-size:.85em;line-height:1.15;color:var(--mut);overflow:hidden;display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical}
    .val{grid-column:1/-1;display:flex;align-items:baseline;gap:.3em;min-width:0;margin-top:.45em}
    .val b{font-size:1.75em;font-weight:600;line-height:1;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;font-variant-numeric:tabular-nums;letter-spacing:-.01em}
    .val.txt b{font-size:1.2em;line-height:1.15}
    .val em{font-style:normal;font-size:.9em;color:var(--mut);white-space:nowrap}
    .bar{grid-column:1/-1;display:block;height:.3em;border-radius:.2em;margin-top:.55em;background:var(--line);overflow:hidden}
    .bar u{display:block;height:100%;border-radius:inherit;background:var(--t);text-decoration:none;transition:width .4s}
    .tile.tone-neutral .val b{color:var(--mut)}
    .tile.tone-warning .val b,.tile.tone-error .val b{color:var(--t)}

    .sel select,.pick select{position:absolute;inset:0;width:100%;height:100%;opacity:0;cursor:pointer;font-size:16px;border:0}
    .pick{position:relative}
    .pick .edit{position:relative;z-index:1;display:grid;place-items:center;width:2.1em;height:2.1em;border-radius:.65em;color:var(--mut);flex:none}
    .pick .edit ha-icon{--mdc-icon-size:1.2em}
    .pick:focus-within{outline:2px solid var(--pri);outline-offset:2px}
    .chev{--mdc-icon-size:1.2em;color:var(--mut);margin-left:auto;flex:none;align-self:center}
    .sel .chev{position:absolute;top:.55em;right:.4em;margin:0}

    .sl{padding:.5em .9em;display:flex;align-items:center;gap:.7em}
    .slh{display:contents}
    .slh .chip{order:0}.slh .at{order:1;flex:none;min-width:0}
    .slv{order:3;min-width:3.3em;justify-content:flex-end;display:flex;align-items:baseline;gap:.2em;white-space:nowrap}
    .slv b{font-size:1.3em;font-weight:600;line-height:1;font-variant-numeric:tabular-nums}
    .slv em{font-style:normal;font-size:.95em;color:var(--mut)}
    .sl input[type=range]{order:2;flex:1 1 0;width:0;min-width:3em;-webkit-appearance:none;appearance:none;height:1.8em;margin:0;background:transparent;touch-action:pan-y;cursor:pointer}
    .sl input[type=range]::-webkit-slider-runnable-track{height:.7em;border-radius:.4em;background:linear-gradient(to right,var(--t) var(--p),var(--line) var(--p))}
    .sl input[type=range]::-webkit-slider-thumb{-webkit-appearance:none;appearance:none;width:1.5em;height:1.5em;margin-top:-.4em;border-radius:50%;background:var(--t);border:.2em solid color-mix(in srgb,var(--txt) 85%,transparent);box-shadow:0 .1em .4em rgba(0,0,0,.35)}
    .sl input[type=range]::-moz-range-track{height:.7em;border-radius:.4em;background:var(--line)}
    .sl input[type=range]::-moz-range-progress{height:.7em;border-radius:.4em;background:var(--t)}
    .sl input[type=range]::-moz-range-thumb{width:1.1em;height:1.1em;border-radius:50%;background:var(--t);border:.2em solid color-mix(in srgb,var(--txt) 85%,transparent)}

    .tile{position:relative}.tile>.chev{position:absolute;top:.5em;right:.35em;margin:0}
    .rm{flex:1;min-width:0;display:flex;align-items:center;gap:.8em;align-self:stretch}
    .pill.arm{background:color-mix(in srgb,var(--err) 18%,transparent);border-color:var(--err)}
    .pkgs{padding:.6em .9em;display:grid;gap:.4em}
    .pkgs header{display:flex;justify-content:space-between;align-items:center;font-size:.95em}.pkgs header span{color:var(--mut)}
    .plist{max-height:13em;overflow:auto;overscroll-behavior:auto;touch-action:pan-y;font-size:.88em;-webkit-user-select:text;user-select:text}
    .prow{display:grid;grid-template-columns:minmax(0,1fr) auto;gap:.8em;padding:.25em 0;border-top:1px solid var(--line)}
    .prow span{overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.prow b{font-weight:400;color:var(--mut);font-variant-numeric:tabular-nums;white-space:nowrap}
    .pkgs small{color:var(--mut);font-size:.78em;line-height:1.35}.pkgs code{font-family:ui-monospace,Menlo,monospace;color:var(--txt)}
    .row{width:100%;min-height:3.2em;padding:.45em .9em;display:flex;align-items:center;gap:.8em}
    .ut{flex:1;min-width:0;display:flex;flex-direction:column;gap:.15em}.ut b{font-size:1.05em}.ut small{color:var(--mut);font-size:.85em;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}

    .at{display:flex;flex-direction:column;gap:.15em;min-width:0}.at b{font-size:1em;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.at small{color:var(--mut);font-size:.82em;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
    .foot{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:.6em}
    .foot.odd .act:first-child{grid-column:1/-1}
    .act{min-width:0;min-height:3.4em;display:flex;align-items:center;gap:.7em;padding:.5em .8em;background:var(--fill);border:1px solid var(--line);border-radius:1em}
    .act.danger .chip{--t:var(--err)}
    .act.arm{background:color-mix(in srgb,var(--err) 18%,transparent);border-color:var(--err)}
    .act.arm .chip{--t:var(--err)}
    .act.sent{border-color:var(--ok)}.act.sent .chip{--t:var(--ok)}
    /* Sehr schmal: Platz für Titel und Schaltfläche der Update-Zeile */
    ha-card.slim .upd .chip{display:none}
    .upd .ut b{overflow-wrap:anywhere}
    .act.arm .at b,.act.arm .at small{white-space:normal}
    .act:disabled{opacity:.45;cursor:default}
    .setup{padding:1em;color:var(--mut);line-height:1.4}
    .act.busy,.pill.busy{opacity:.6}

    /* vier Messwerte nebeneinander und Aktionen in einer Reihe erst, wenn sie Platz haben */
    ha-card.w560 .foot.n3{grid-template-columns:repeat(3,minmax(0,1fr))}ha-card.w560 .foot.n3.odd .act:first-child{grid-column:auto}
    ha-card.slim .tiles,ha-card.slim .ctl{grid-template-columns:repeat(2,minmax(0,1fr))}ha-card.slim .two,ha-card.slim .foot{grid-template-columns:1fr}
    /* Kompakt: kleines Hochformat-Display (z. B. Raspberry Pi 7" hochkant) – alles ohne Scrollen auf eine Bildschirmhöhe */
    ha-card.compact{font-size:calc(12.5px*var(--s))}
    ha-card.compact main{padding:calc(9px*var(--s));gap:.45em}
    ha-card.compact .tiles,ha-card.compact .two,ha-card.compact .ctl,ha-card.compact .foot{gap:.4em}
    ha-card.compact .head{min-height:3em;gap:.4em}
    ha-card.compact h1{font-size:1.45em}
    ha-card.compact .title{gap:.55em}
    ha-card.compact .title p{margin:.1em 0 0;font-size:.85em}
    ha-card.compact .chip.big{width:2.35em;height:2.35em}ha-card.compact .chip.big ha-icon{--mdc-icon-size:1.45em}
    ha-card.compact .pill{min-height:1.8em}
    ha-card.compact .tile{min-height:0;padding:.5em .6em}
    ha-card.compact .tiles .tile,ha-card.compact .ctl .tile{padding:.45em .45em .45em .5em;row-gap:.1em}
    ha-card.compact .tiles .val b{font-size:1.15em}
    ha-card.compact .tiles .bar{margin-top:.2em}
    ha-card.compact .two .tile{padding:.4em .6em}
    ha-card.compact .row{min-height:0;padding:.35em .75em}
    ha-card.compact .act{min-height:0;padding:.35em .65em}
    ha-card.compact .sl{padding:.3em .75em}
    ha-card.compact .bgimg{height:8.5em}
    /* Gerätebild groß im Hintergrund – nur Maske + Deckkraft, kein Blur */
    ha-card{position:relative}
    ha-card::-webkit-scrollbar{display:none}
    main{position:relative;z-index:1}
    .bgimg{position:absolute;z-index:0;top:.5em;right:.7em;height:12em;width:auto;max-width:62%;object-fit:contain;object-position:right top;opacity:.7;pointer-events:none;
      -webkit-mask-image:radial-gradient(ellipse 70% 62% at 55% 34%,#000 38%,transparent 80%);mask-image:radial-gradient(ellipse 70% 62% at 55% 34%,#000 38%,transparent 80%)}
    @container (max-width:399px){.bgimg{height:11em;opacity:.62}}
    @container (min-width:700px){.bgimg{height:14em}}
    @media (prefers-reduced-motion:reduce){.bar u{transition:none}}
  `;}
}
if(!customElements.get("touchkio-card"))customElements.define("touchkio-card",TouchkioCard);
window.customCards=window.customCards||[];
if(!window.customCards.some(c=>c.type==="touchkio-card"))window.customCards.push({type:"touchkio-card",name:"TouchKio Card",description:TKT().description,preview:true,documentationURL:"https://github.com/BeGiBue/home-assistant-touchkio-card"});
console.info(`TouchKio Card v${TOUCHKIO_CARD_VERSION}`);
