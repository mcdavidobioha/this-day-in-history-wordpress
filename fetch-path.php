
<?php


class parse_history
{

    public $url = 'http://history.muffinlabs.com/date/';
    public $url2 = 'https://byabbe.se/on-this-day/';
    public $wiki_summary = "https://en.wikipedia.org/api/rest_v1/page/summary/";
    public function curl_get($url)
    {
        $curl_handle=curl_init();
        curl_setopt($curl_handle, CURLOPT_URL,$url);
        curl_setopt($curl_handle, CURLOPT_CONNECTTIMEOUT, 2);
        curl_setopt($curl_handle, CURLOPT_RETURNTRANSFER, 1);
        curl_setopt($curl_handle, CURLOPT_USERAGENT, "Googlebot/2.1 (http://www.googlebot.com/bot.html)");
        $query = curl_exec($curl_handle);
        curl_close($curl_handle);
        return $query;
    }

    function summary($slug){
        return json_decode($this->curl_get($this->wiki_summary.$slug));
    }

    public function build_history($day, $month)
    {

        if (intval($month) && intval($day)) {
//            $channel = $this->url . $month . '/' . $day;
            $channel = $this->url2 . $month . '/' . $day.'/events.json';

            $result =  json_decode($this->curl_get($channel));


            $data = array();


            $events = !empty($result->events) ? $result->events : "";


            foreach ($events as $item):

                $getTitle = array();

                foreach ($item->wikipedia as $as ):
                    $getTitle[] =  $as->title;
                endforeach;

                $dexm = array();

            $normalized = implode(" ",$getTitle);
                $canonical = str_replace(" ", "_", $normalized);
                $arr_str = explode(" ", $canonical);

            for ($x=0; $x<=count($arr_str);$x++):



                $dexm[] = $this->summary($arr_str[0]);


            break;


            endfor;

            $descript = "";
            $thumb = "";
                    if(!empty(!empty($dexm[0]) && $dexm[0]->title !== "Not found." && !empty($dexm[0]->title) && $dexm[0]->type !==  "https://mediawiki.org/wiki/HyperSwitch/errors/not_found")) {
                        $descript = (!empty($dexm[0]->extract)) ? $dexm[0]->extract : "";
                        $thumb = (!empty($dexm[0]->thumbnail->source)) ? $dexm[0]->thumbnail->source : "" ;
                            }

                $data[] = array(

                    'title' => $item->description,
                    'year' => $result->date.' '.$item->year,
                    'general_url' => $result->wikipedia,
                    'description'=> $descript,
                    'thumbnail'=> $thumb
                );

            endforeach;

            

        } else {
            echo 'month and date must be numbers';
        }


        $response = array(
            'data' => $data
        );

        return json_encode($response);

    }


}

$pr = new parse_history();

$history = json_decode($pr->build_history('18', '6'));


//$pr->build_history('1', '1');

//var_dump($history);

?>
<!-- Button trigger modal -->
<!DOCTYPE html>
<html>
<head>
    <meta charset="utf-8">
    <meta name="viewport" content="width=device-width, initial-scale=1">
    <link href="https://cdn.jsdelivr.net/npm/bootstrap@5.1.3/dist/css/bootstrap.min.css" rel="stylesheet" integrity="sha384-1BmE4kWBq78iYhFldvKuhfTAU6auU8tT94WrHftjDbrCEXSU1oBoqyl2QvZ6jIW3" crossorigin="anonymous">


</head>
<body>




<!-- Modal -->
<div class="modal fade " id="exampleModal" tabindex="-1" aria-labelledby="exampleModalLabel" aria-hidden="true">
    <div class="modal-dialog  modal-lg modal-dialog-scrollable">
        <div class="modal-content">
            <div class="modal-header">
                <h5 class="modal-title" id="exampleModalLabel">Modal title</h5>
                <button type="button" class="btn-close" data-bs-dismiss="modal" aria-label="Close"></button>
            </div>
            <div class="modal-body">
                <div class="container">
                    <div class="row">
                        <div class="col-md-12">


                            <table class="table table-striped">
                                <thead>
                                <tr>
                                    <th class="active">
                                        <input type="checkbox" class="select-all checkbox" name="select-all" />
                                    </th>
                                    <th>Year</th>
                                    <th>Title</th>
                                    <th>Descrpition</th>
                                    <th>Wiki Url</th>

                                </tr>
                                </thead>
                                <tbody>
	                            <?php foreach ($history->data as $datum): ?>
                                    <tr >
                                        <td class="active">
                                            <input type="checkbox" class="select-item checkbox" name="select-item" value="1000" />
                                        </td>
                                        <td><?php echo $datum->year ?></td>
                                        <td><?php echo $datum->title ?></td>
                                        <td><?php echo $datum->description ?></td>
                                        <td><?php echo $datum->general_url ?></td>
                                        <td><img src="<?php echo $datum->thumbnail ?> "></td>

                                    </tr>
	                            <?php  endforeach; ?>
                                </tbody>

                            </table>
                            <button id="select-all" class="btn button-default">SelectAll/Cancel</button>
                            <button id="select-invert" class="btn button-default">Invert</button>
                            <button id="selected" class="btn button-default">GetSelected</button>
                        </div>
                    </div>
                </div>
            </div>
            <div class="modal-footer">
                <button type="button" class="btn btn-secondary" data-bs-dismiss="modal">Close</button>
                <button type="button" class="btn btn-primary">Save changes</button>
            </div>
        </div>
    </div>
</div>

<div class="container">
    <div class="row">
        <div class="col-md-6 d-flex justify-content-center">
            <button type="button" class="btn btn-primary" data-bs-toggle="modal" data-bs-target="#exampleModal">
                Launch
            </button>
        </div>
    </div>

</div>
</body>
</html>





<script src="https://code.jquery.com/jquery-3.6.0.min.js"></script>
<script src="https://cdn.jsdelivr.net/npm/bootstrap@5.1.3/dist/js/bootstrap.bundle.min.js" integrity="sha384-ka7Sk0Gln4gmtz2MlQnikT1wXgYsOg+OMhuP+IlRH9sENBO0LRn5q+8nbTov4+1p" crossorigin="anonymous"></script>

<script>
    $(function(){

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
        $("#selected").click(function () {
            var items=[];
            $("input.select-item:checked:checked").each(function (index,item) {
                items[index] = item.value;
            });
            if (items.length < 1) {
                alert("no selected items!!!");
            }else {
                var values = items.join(',');
                console.log(values);
                var html = $("<div></div>");
                html.html("selected:"+values);
                html.appendTo("body");
            }
        });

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
</script>
