
jQuery(document).ready(function($) {
    $(function(){

        function basename(path){
            return path.split("/").reverse()[0]
        }


        const wiki_url = "https://en.wikipedia.org/api/rest_v1/page/summary/"

        const third_party = 'https://byabbe.se/on-this-day/'

        const  summary =  async (slug) => {

      return  await  $.ajax({
                url: wiki_url+slug , method: 'GET', dataType: "json"
            })

        }



        $("#getevdate").on("click", ()=> {
            let date = $("#evdate").val(), cldate = date.replace("-", " "),  arrdate = cldate.split(" "), clarr = arrdate[1].replace("-", " "), regExp = /^0[0-9].*$/, day = clarr.split(" ")[0], month = clarr.split(" ")[1], newday =   day.replace(/^0+/, '') , newmonth =  month.replace(/^0+/, '')



            if (parseInt(newday) && parseInt(newmonth)){

                let channel = third_party+ newmonth + '/' + newday+'/events.json', data = []




                //     html = '<table class="table table-striped table-responsive " width="100%">'
                // html+= '<thead>'
                // html+= ' <tr>'
                // html+= '<th class="active">'
                // html+= ' <input type="checkbox" class="select-all checkbox" name="select-all">'
                // html+= '</th>'
                // html+= '<th>S/N</th>'
                // html+= ' <th>Thumbnail</th>'
                // html+= '<th>On This Day</th>'
                // html+= '<th>Summary</th>'
                // html+= '</tr>'
                // html+= '</thead>'
                // html+= '<tbody id="data-tbody">'

                let x =1;


                $.ajax({
                    url: channel,
                    method: 'GET',
                    dataType: 'JSON'
                }).done( res => {

                    let events = (res.events !== "" ) ? res.events: ""

                    // let table = '<table>'
                      var  table = '<table class="table table-striped table-responsive " width="100%">'
                    table+= '<thead>'
                    table+= ' <tr>'
                    table+= '<th class="active">'
                    table+= ' <input type="checkbox" class="select-all checkbox" name="select-all">'
                    table+= '</th>'
                    table+= '<th>S/N</th>'
                    table+= ' <th>Thumbnail</th>'
                    table+= '<th>On This Day</th>'
                    table+= '<th>Summary</th>'
                    table+= '</tr>'
                    table+= '</thead>'
                    table+= '<tbody >'

                    let image = {}

                    // table += '<tbody>'
                    events.forEach( (index, value)=>{

                        let wikiped = index.wikipedia[0], wikipedtitle = ""


                        if (typeof wikiped !== "undefined"){

                            wikipedtitle = wikiped.wikipedia

                        }
                        let getpath = new URL(wikipedtitle, location), titleslug = basename(getpath.pathname);

                        table+='<tr> '
                        summary(titleslug).then( res => {

                            if (res !== "" && res.type !== "https://mediawiki.org/wiki/HyperSwitch/errors/not_found" && res.title !== "Not found.") {
                                if (typeof res.originalimage !== "undefined" || typeof res.thumbnail !== "undefined") {


                                    image[titleslug] =  (res.originalimage.source !== "") ? res.originalimage.source : res.thumbnail.source

                                    var yru =(res.originalimage.source !== "") ? res.originalimage.source : res.thumbnail.source




                                }

                            }

                            document.getElementById("data-image").innerHTML =yru
                        })


                        let year = new Date()

                       let newyear = index.year+'-'+month+'-'+day, clearyear = newyear.replace(" ", "-")

                        console.log(clearyear)

                        table+=  '<td class="active"> <input type="checkbox" class="select-item checkbox" name="select-item" value="1000" /></td>'
                          table+=  '<td> '+x+'</td>'


                          table+=  '<td id="data-desc"> '+index.description+'</td>'
                          table+=  '<td id="data-year">'+clearyear+'</td>'
                          table+=  '<td id="data-image">'+image+'</td>'
                          table+=  '<td id="data-summary">'+image+'</td>'
                            table+='</tr>'
                        x++
                    })






                    table += '</tbody>'
                    table += '</table>'
                    document.getElementById('table-root').innerHTML = table




                })








            }else {
                alert('Day and Month must be numbers')
            }




            // $.ajax({
            //     url: ajaxurl,
            //     type:"post",
            //     dataType:'json',
            //     data: {
            //         action:'set_form',
            //         day:newday,
            //         month:newmonth
            //     },
            //     success: function(response){
            //         console.log(response)
            //     }
            // });
        });
        //button select all or cancel
        $("#select-all").click(function () {
            var all = $("input.select-all")[0];
            all.checked = !all.checked
            var checked = all.checked;
            $("input.select-item").each(function (index,item) {
                item.checked = checked;
            });
        });

        //button select invert
        $("#select-invert").click(function () {
            $("input.select-item").each(function (index,item) {
                item.checked = !item.checked;
            });
            checkSelected();
        });

        //button get selected info
        // $("#selected").click(function () {
        //     var items=[];
        //     $("input.select-item:checked:checked").each(function (index,item) {
        //         items[index] = item.value;
        //     });
        //     if (items.length < 1) {
        //         alert("no selected items!!!");
        //     }else {
        //         var values = items.join(',');
        //         console.log(values);
        //         var html = $("<div></div>");
        //         html.html("selected:"+values);
        //         html.appendTo("body");
        //     }
        // });

        $("#selected").on("click", (e)=> {
            // console.log(e)

            var items = []
            $("input.select-item:checked:checked").each(function (index,item) {
                        // items[index] = item.value;

                      items[index] =  item.closest("tr")






                    });

            items.forEach((e, g)=> {

                let content = e.getElementsByTagName("td"), desc, img, year, summary

                for (let a = 0; a< content.length; a++){
                    if (content[a].id === "data-desc"){
                      desc = content[a].innerText


                    }
                    if (content[a].id === "data-year"){
                        year = content[a].innerText
                    }
                }

                let history_data = {action:'set_form', title: year, excerpt: desc}

                $.ajax({
                    url: ajaxurl,
                    method: "POST",
                    data: history_data,
                    dataType: "JSON"
                }).done (res => {
                    console.log(res)
                })
            })

        })

        //column checkbox select all or cancel
        $("input.select-all").click(function () {
            var checked = this.checked;
            $("input.select-item").each(function (index,item) {
                item.checked = checked;
            });
        });

        //check selected items
        $("input.select-item").click(function () {
            var checked = this.checked;
            console.log(checked);
            checkSelected();
        });

        //check is all selected
        function checkSelected() {
            var all = $("input.select-all")[0];
            var total = $("input.select-item").length;
            var len = $("input.select-item:checked:checked").length;
            console.log("total:"+total);
            console.log("len:"+len);
            all.checked = len===total;
        }
    });
})