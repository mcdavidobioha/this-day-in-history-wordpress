jQuery(document).ready(function ($) {
    $(function () {

        function basename(path) {
            return path.split("/").reverse()[0]
        }


        const wiki_url = "https://en.wikipedia.org/api/rest_v1/page/summary/"

        const third_party = 'https://byabbe.se/on-this-day/'

        const summary = (slug) => {

            return $.ajax({
                url: wiki_url + slug, method: 'GET', dataType: "json"
            })

        }


        $("#getevdate").on("click", async (e) => {

            try {

                if (navigator.onLine) {

                    let date = $("#evdate").val(), spinnerbtn = $("#loading-events"), evbtn = $("#getevdate"), imprtbtn = $("#import-btn")

                    if (date.length !== 0) {

                        let cldate = date.replace("-", " "), arrdate = cldate.split(" "),
                            clarr = arrdate[1].replace("-", " "), regExp = /^0[0-9].*$/, day = clarr.split(" ")[0],
                            month = clarr.split(" ")[1], newday = day.replace(/^0+/, ''),
                            newmonth = month.replace(/^0+/, '')

                        if (parseInt(newday) && parseInt(newmonth)) {

                            spinnerbtn.removeClass("d-none")
                            e.target.classList.add("d-none")

                            let channel = third_party + newmonth + '/' + newday + '/events.json', data = []


                            // let timeout = setTimeout( async () =>{

                            await $.ajax({
                                url: channel,
                                method: 'GET',
                                dataType: 'JSON',
                                timeout: 10000,
                                cache: true
                            }).then(res => {

                                spinnerbtn.addClass("d-none")
                                e.target.classList.remove("d-none")

                                e.target.innerText = "Fetch events again."

                                imprtbtn.removeClass("d-none")


                                let events = (res.events !== "") ? res.events : "", x = 1;

                                var table = '<table class="table table-striped table-responsive " width="100%">'
                                table += '<thead>'
                                table += ' <tr>'
                                table += '<th class="active">'
                                table += ' <input type="checkbox" class="select-all checkbox" name="select-all">'
                                table += '</th>'
                                table += '<th>S/N</th>'
                                table += ' <th>Thumbnail</th>'
                                table += '<th>On This Day</th>'
                                table += '<th>Year</th>'
                                table += '<th>Summary</th>'
                                table += '</tr>'
                                table += '</thead>'
                                table += '<tbody >'



                                events.forEach((index, value) => {


                                    let wikiped = index.wikipedia[0], wikipedtitle = ""


                                    if (typeof wikiped !== "undefined") {

                                        wikipedtitle = wikiped.wikipedia

                                    }
                                    let getpath = new URL(wikipedtitle, location),
                                        titleslug = basename(getpath.pathname),
                                        newyear = index.year + '-' + month + '-' + day,
                                        clearyear = newyear.replace(" ", "-")

                                    table += '<tr> '

                                    var yts =     $.ajax({
                                        url: wiki_url + titleslug,
                                        method: 'GET',
                                        dataType: "json",
                                        global: false,
                                        async:false,
                                        success: function (res) {

                                          return res

                                        }


                                    }).responseText




                                    let response = JSON.parse(yts), image = "", detail = "";


                                    if (response !== "" && response.type !== "https://mediawiki.org/wiki/HyperSwitch/errors/not_found" && response.title !== "Not found.") {

                                         if (typeof response.originalimage !== "undefined" || typeof response.thumbnail !== "undefined") {
                                             if(response.originalimage.source !== " " || response.thumbnail.source !== " " && response.originalimage.source !== undefined && response.thumbnail.source !== undefined ) {
                                                 image = response.originalimage.source
                                             }else if(response.originalimage.source !== " " || response.thumbnail.source !== " " && response.originalimage.source !== undefined && response.thumbnail.source !== undefined){
                                              image =   response.thumbnail.source
                                             }else {
                                             image =  "https://upload.wikimedia.org/wikipedia/commons/thumb/a/ac/No_image_available.svg/1024px-No_image_available.svg.png" }

                                         }

                                        detail = (typeof response.extract !== "undefined" && response.extract !== "") ? response.extract : "";

                                    }



                                    table += '<td class="active"> <input type="checkbox" class="select-item checkbox" name="select-item" value="1000" /></td>'
                                    table += '<td> ' + x + '</td>'
                                    table += '<td id="data-image"><img src="' + image + '" class="img-thumbnail img-fluid"> </td>'
                                    table += '<td id="data-desc"> ' + index.description + '</td>'
                                    table += '<td id="data-year">' + clearyear + '</td>'
                                    table += '<td id="data-summary">' + detail + '</td>'
                                    table += '</tr>'
                                    x++
                                })

                                table += '</tbody>'
                                table += '</table>'

                                document.getElementById("table-root").innerHTML = table

                            })
                                .catch(e => {

                                    if (e.statusText === "timeout"){
                                        spinnerbtn.addClass("d-none")
                                        evbtn.removeClass("d-none")
                                        alert("Process Timeout.")
                                    }
                                if (e.status === 404) {
                                    alert("No Event found for date " + newday + "-" + newmonth + " , select another date and try ")
                                    spinnerbtn.addClass("d-none")
                                    evbtn.removeClass("d-none")
                                }
                                if (e.statusText === "error" && !e.status === 404) {

                                    spinnerbtn.addClass("d-none")
                                    evbtn.removeClass("d-none")
                                    alert("Error Occured. Refresh page and try again.")
                                }




                            })



                        } else {
                            alert('Day and Month must be numbers')
                        }
                    } else {
                        alert("Please select date to continue.")
                    }
                }else {

                    alert("Internet connection isnt available. Connect to the internet and try again.")
                }
            } catch (e) {
                console.log(e)
            }
        });
        //button select all or cancel
        $("#select-all").click(function () {
            var all = $("input.select-all")[0];
            all.checked = !all.checked
            var checked = all.checked;
            $("input.select-item").each(function (index, item) {
                item.checked = checked;
            });
        });

        //button select invert
        $("#select-invert").click(function () {
            $("input.select-item").each(function (index, item) {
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

        $("#selected").on("click", (e) => {


            var items = []


            console.log(items.length)
            // console.log(e)


                $("input.select-item:checked:checked").each(function (index, item) {


                    items[index] = item.closest("tr")


                });
            if (items.length > 0 ) {

                items.forEach((e, g) => {

                    let content = e.getElementsByTagName("td"), desc, img, year, summary

                    for (let a = 0; a < content.length; a++) {
                        if (content[a].id === "data-desc") {
                            desc = content[a].innerText


                        }
                        if (content[a].id === "data-year") {
                            year = content[a].innerText
                        }
                        if (content[a].id === "data-image"){

                            img = content[a].innerText
                        }
                        if (content[a].id === "data-summary"){

                            summary = content[a].innerText
                        }
                    }

                    let history_data = {action: 'set_form', title: year, excerpt: desc, image: img, content: summary}

                    $.ajax({
                        url: ajaxurl,
                        method: "POST",
                        data: history_data,
                        dataType: "JSON"
                    }).done(res => {
                       if (res.status === "success"){
                           alert( g + " Events imported")
                       }
                    })
                })
            }else {
                alert("No events selected")
            }

        })

        //column checkbox select all or cancel
        $("input.select-all").click(function () {
            var checked = this.checked;
            $("input.select-item").each(function (index, item) {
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
            console.log("total:" + total);
            console.log("len:" + len);
            all.checked = len === total;
        }
    });
})