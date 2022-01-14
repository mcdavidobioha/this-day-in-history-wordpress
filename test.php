<?php


class parse_history {

    public $url = 'http://history.muffinlabs.com/date/';

    public function build_history($day, $month){
//        $array = function ($month, $day){
//
//        };

        $history = '';
        $response = '';
        if(intval($month) && intval($day)){
           $channel =  $this->url.$month.'/'.$day;

           $response = json_decode(file_get_contents($channel, true));

        }else {
	        $history = 'month and date must be numbers';
        }

echo $history;

        return $response;

    }
}

$pr = new parse_history();

$history = $pr->build_history('25', '12');

$data = $history->data->Events;








?>



 <table style="width: 100%; border: 1px solid green" border="1">

     <thead>
     <tr>
         <th>Year</th>
         <th>Text</th>
         <th>Description</th>
     </tr>
     </thead>
     <tbody>
     <?php foreach ($data as $datum): ?>
     <tr >
         <td><?php echo $datum->year ?></td>
         <td><?php echo $datum->text ?></td>
         <td><?php echo strip_tags($datum->no_year_html) ?></td>
     </tr>
     <?php  endforeach; ?>
     </tbody>

 </table>



<?php

require 'simple_html_dom.php';
$dom = new DOMDocument();
$dom->load('https://en.wikipedia.org/wiki/Abbasid_Revolution#Khorosan_phase');    // or loadHTML($str)
//$dom->load('path/to/xmlfile.xml');              // or loadXML($str)
//
//
//$html = file_get_html('https://en.wikipedia.org/wiki/Abbasid_Revolution#Khorosan_phase');
////print_r($html->find('div') );
//
//var_dump($dom);
//$feedarray = array();
//
//foreach ($dom->getElementsByTagName('p') as $item){
//
//}

$q = isset($_GET["q"]);

$url = 'https://en.wikipedia.org/w/api.php';
$json = file_get_contents($url);

/*
print "<pre>";print_r($json);print "</pre>";
*/

$data = json_decode($json,true);
echo $data['query']['search'][0]['title'];
//    $feedarray = array(
//
//	    'title'=>$item->getElementByTagName
//    );
//}

//foreach ($dom->getElementsByTagName('div') as $item){
//
//    echo $item;
//}


//var_dump($dom);
//$table = $dom->getElementById('mytable-id');    // DOMElement
//$lines = $table->getElementsByTagName('tr');    // DOMNodeList
//$links = $dom->getElementsByTagName('a');

?>