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

    public function build_history($day, $month)
    {

        if (intval($month) && intval($day)) {
//            $channel = $this->url . $month . '/' . $day;
            $channel = $this->url2 . $month . '/' . $day.'/events.json';

            $result =  json_decode($this->curl_get($channel));
            $summary = function ($slug) {

                return json_decode($this->curl_get($this->wiki_summary.$slug), true);
            };

            $data = array();
//
//
//            die();     echo  json_encode($result->events);


            $events = $result->events;


            foreach ($events as $item):

                $getTitle = array();

                foreach ($item->wikipedia as $as ):
                    $getTitle[] =  $as->title;
                endforeach;


                $dexm = array();
//
//
//


            $normalized = implode(" ",$getTitle);
                $canonical = str_replace(" ", "_", $normalized);
                $arr_str = explode(" ", $canonical);


//
//
//
            for ($x=0; $x<=count($arr_str);$x++):



                $dexm[] = $summary($arr_str[0]);


            break;


            endfor;

//                if (!empty($dexm[0])) {
//                    if ($dexm[0]["title"] !== "Not found." && !empty($dexm[0]["title"]) && $dexm[0]["type"] !==  "https://mediawiki.org/wiki/HyperSwitch/errors/not_found"  ) {
//
//                    }
//                }

                $descript = !empty(!empty($dexm[0]) && $dexm[0]["title"] !== "Not found." && !empty($dexm[0]["title"]) && $dexm[0]["type"] !==  "https://mediawiki.org/wiki/HyperSwitch/errors/not_found"  ) ? $dexm[0]["extract_html"] : null;

                var_dump($descript);

//                $data[] = array(
//
//                    'title' => $item->description,
//                    'year' => $result->date.' '.$item->year,
//                    'general_url' => $result->wikipedia,
////                    'description'=> $descript,
////                    'thumbnail'=> $dexm
//                );

            endforeach;


//
//            foreach ($getTitle as $as ):
//                var_dump($as[$i]->title);
//                endforeach;
//            for ($x=0; $x< count($getTitle); $x++):
//
//                var_dump($getTitle[$x]);
//                endfor;


            var_dump($data);

        } else {
            echo 'month and date must be numbers';
        }




        $response = array(
            'data' => $data
        );

        return json_encode($response);

    }

    public function bootstrap_modal(){

        ?>
        <!-- Button trigger modal -->
        <button type="button" class="btn btn-primary" data-toggle="modal" data-target="#exampleModal">
            Launch demo modal
        </button>

        <!-- Modal -->
        <div class="modal fade" id="exampleModal" tabindex="-1" aria-labelledby="exampleModalLabel" aria-hidden="true">
            <div class="modal-dialog">
                <div class="modal-content">
                    <div class="modal-header">
                        <h5 class="modal-title" id="exampleModalLabel">Modal title</h5>
                        <button type="button" class="close" data-dismiss="modal" aria-label="Close">
                            <span aria-hidden="true">&times;</span>
                        </button>
                    </div>
                    <div class="modal-body">
                        ...
                    </div>
                    <div class="modal-footer">
                        <button type="button" class="btn btn-secondary" data-dismiss="modal">Close</button>
                        <button type="button" class="btn btn-primary">Save changes</button>
                    </div>
                </div>
            </div>
        </div>

            <?php

    }
}

$pr = new parse_history();

$history = json_decode($pr->build_history('1', '1'));



//$pr->build_history('1', '1');



?>

        <table style="width: 100%; border: 1px solid green" border="1">

            <thead>
            <tr>
                <th>Year</th>
                <th>Title</th>
                <th>Descrpition</th>
                <th>Wiki_Url</th>
            </tr>
            </thead>
            <tbody>
            <?php foreach ($history->data as $datum): ?>
                <tr >
                    <td><?php echo $datum->year ?></td>
                    <td><?php echo $datum->title ?></td>
<!--                    <td>--><?php //echo $datum->description ?><!--</td>-->
                    <td><?php echo $datum->general_url ?></td>

                </tr>
            <?php  endforeach; ?>
            </tbody>

        </table>


<?php




?>