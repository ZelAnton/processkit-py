window.BENCHMARK_DATA = {
  "lastUpdate": 1798860370099,
  "repoUrl": "https://github.com/ZelAnton/processkit-py",
  "entries": {
    "processkit benchmarks": [
      {
        "commit": {
          "author": {
            "name": "Anton Zhelezniakou",
            "username": "ZelAnton",
            "email": "github@zelanton.net"
          },
          "committer": {
            "name": "Anton Zhelezniakou",
            "username": "ZelAnton",
            "email": "github@zelanton.net"
          },
          "id": "91b315ed479e88bfa4ffe1ee85a8632c8ff3f1d0",
          "message": "Fix Nightly benchmark branch bootstrap cleanup",
          "timestamp": "2026-08-08T07:51:34Z",
          "url": "https://github.com/ZelAnton/processkit-py/commit/91b315ed479e88bfa4ffe1ee85a8632c8ff3f1d0"
        },
        "date": 1786178230150,
        "tool": "pytest",
        "benches": [
          {
            "name": "benchmarks/test_aoutput_as_completed.py::test_aoutput_as_completed_throughput",
            "value": 10.905059753714808,
            "unit": "iter/sec",
            "range": "stddev: 0.004663055844123874",
            "extra": "mean: 91.70055209090901 msec\nrounds: 11"
          },
          {
            "name": "benchmarks/test_lifecycle_events.py::test_lifecycle_events_throughput",
            "value": 18.73105689193531,
            "unit": "iter/sec",
            "range": "stddev: 0.004685053243842897",
            "extra": "mean: 53.38727044444309 msec\nrounds: 18"
          },
          {
            "name": "benchmarks/test_output_all.py::test_output_all_concurrency[1]",
            "value": 63.463674171090474,
            "unit": "iter/sec",
            "range": "stddev: 0.0002981747802406985",
            "extra": "mean: 15.757045476190358 msec\nrounds: 63"
          },
          {
            "name": "benchmarks/test_output_all.py::test_output_all_concurrency[10]",
            "value": 16.845224727585663,
            "unit": "iter/sec",
            "range": "stddev: 0.002018102342729392",
            "extra": "mean: 59.36400470587992 msec\nrounds: 17"
          },
          {
            "name": "benchmarks/test_output_all.py::test_output_all_concurrency[50]",
            "value": 3.3014632760719405,
            "unit": "iter/sec",
            "range": "stddev: 0.00236893100079932",
            "extra": "mean: 302.8959937999957 msec\nrounds: 5"
          },
          {
            "name": "benchmarks/test_output_all.py::test_aoutput_all_concurrency[1]",
            "value": 60.755174173983484,
            "unit": "iter/sec",
            "range": "stddev: 0.0009855563662859012",
            "extra": "mean: 16.459503467742817 msec\nrounds: 62"
          },
          {
            "name": "benchmarks/test_output_all.py::test_aoutput_all_concurrency[10]",
            "value": 16.705504573622274,
            "unit": "iter/sec",
            "range": "stddev: 0.0008701237562001735",
            "extra": "mean: 59.86050858822811 msec\nrounds: 17"
          },
          {
            "name": "benchmarks/test_output_all.py::test_aoutput_all_concurrency[50]",
            "value": 3.312473376740546,
            "unit": "iter/sec",
            "range": "stddev: 0.0014320171834306928",
            "extra": "mean: 301.8892187999995 msec\nrounds: 5"
          },
          {
            "name": "benchmarks/test_process_group.py::test_process_group_start_exit",
            "value": 64.40694580239065,
            "unit": "iter/sec",
            "range": "stddev: 0.0003161214137762711",
            "extra": "mean: 15.526275738460527 msec\nrounds: 65"
          },
          {
            "name": "benchmarks/test_pty.py::test_pty_output_relay",
            "value": 45.18524963001243,
            "unit": "iter/sec",
            "range": "stddev: 0.00038277816307506415",
            "extra": "mean: 22.131115976745463 msec\nrounds: 43"
          },
          {
            "name": "benchmarks/test_spawn_capture.py::test_spawn_capture_processkit",
            "value": 63.38329633157181,
            "unit": "iter/sec",
            "range": "stddev: 0.0003445315625555599",
            "extra": "mean: 15.777027353843867 msec\nrounds: 65"
          },
          {
            "name": "benchmarks/test_spawn_capture.py::test_spawn_capture_subprocess",
            "value": 64.81839878837809,
            "unit": "iter/sec",
            "range": "stddev: 0.0003510006998991245",
            "extra": "mean: 15.427718343750563 msec\nrounds: 64"
          },
          {
            "name": "benchmarks/test_spawn_capture.py::test_spawn_capture_asyncio_subprocess",
            "value": 63.22094192314808,
            "unit": "iter/sec",
            "range": "stddev: 0.0003105340721139191",
            "extra": "mean: 15.817543516128067 msec\nrounds: 62"
          },
          {
            "name": "benchmarks/test_streaming_throughput.py::test_stdout_lines_throughput",
            "value": 2.6526447159609465,
            "unit": "iter/sec",
            "range": "stddev: 0.04675388977741441",
            "extra": "mean: 376.9822599999941 msec\nrounds: 5"
          },
          {
            "name": "benchmarks/test_supervisor.py::test_live_supervisor_session_restarts",
            "value": 8.115209643076396,
            "unit": "iter/sec",
            "range": "stddev: 0.0007591328889209631",
            "extra": "mean: 123.22540562499995 msec\nrounds: 8"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Anton Zhelezniakou",
            "username": "ZelAnton",
            "email": "github@zelanton.net"
          },
          "committer": {
            "name": "Anton Zhelezniakou",
            "username": "ZelAnton",
            "email": "github@zelanton.net"
          },
          "id": "8c00eeb330617711cfc87d446a23228444437121",
          "message": "Make Nightly orphan stress PID-reuse safe",
          "timestamp": "2026-08-08T08:47:02Z",
          "url": "https://github.com/ZelAnton/processkit-py/commit/8c00eeb330617711cfc87d446a23228444437121"
        },
        "date": 1786179939017,
        "tool": "pytest",
        "benches": [
          {
            "name": "benchmarks/test_aoutput_as_completed.py::test_aoutput_as_completed_throughput",
            "value": 11.581748781118742,
            "unit": "iter/sec",
            "range": "stddev: 0.002580194345320039",
            "extra": "mean: 86.34274658333634 msec\nrounds: 12"
          },
          {
            "name": "benchmarks/test_lifecycle_events.py::test_lifecycle_events_throughput",
            "value": 19.11216128319377,
            "unit": "iter/sec",
            "range": "stddev: 0.005293779547854988",
            "extra": "mean: 52.32270621739402 msec\nrounds: 23"
          },
          {
            "name": "benchmarks/test_output_all.py::test_output_all_concurrency[1]",
            "value": 67.98024529380588,
            "unit": "iter/sec",
            "range": "stddev: 0.00019662215504214454",
            "extra": "mean: 14.710155805970832 msec\nrounds: 67"
          },
          {
            "name": "benchmarks/test_output_all.py::test_output_all_concurrency[10]",
            "value": 17.93326357765737,
            "unit": "iter/sec",
            "range": "stddev: 0.0008021504715128131",
            "extra": "mean: 55.76229868421029 msec\nrounds: 19"
          },
          {
            "name": "benchmarks/test_output_all.py::test_output_all_concurrency[50]",
            "value": 3.4250889476590265,
            "unit": "iter/sec",
            "range": "stddev: 0.003009099555967562",
            "extra": "mean: 291.9632206000017 msec\nrounds: 5"
          },
          {
            "name": "benchmarks/test_output_all.py::test_aoutput_all_concurrency[1]",
            "value": 65.89666220177553,
            "unit": "iter/sec",
            "range": "stddev: 0.000363036541535239",
            "extra": "mean: 15.175275447760933 msec\nrounds: 67"
          },
          {
            "name": "benchmarks/test_output_all.py::test_aoutput_all_concurrency[10]",
            "value": 17.44265668898707,
            "unit": "iter/sec",
            "range": "stddev: 0.0015535915922293784",
            "extra": "mean: 57.330716176474375 msec\nrounds: 17"
          },
          {
            "name": "benchmarks/test_output_all.py::test_aoutput_all_concurrency[50]",
            "value": 3.4073857293670122,
            "unit": "iter/sec",
            "range": "stddev: 0.0023569165593907582",
            "extra": "mean: 293.4801279999988 msec\nrounds: 5"
          },
          {
            "name": "benchmarks/test_process_group.py::test_process_group_start_exit",
            "value": 65.51186522545964,
            "unit": "iter/sec",
            "range": "stddev: 0.00047063249355631573",
            "extra": "mean: 15.264410447763797 msec\nrounds: 67"
          },
          {
            "name": "benchmarks/test_pty.py::test_pty_output_relay",
            "value": 44.72519631285731,
            "unit": "iter/sec",
            "range": "stddev: 0.000612220270406253",
            "extra": "mean: 22.358761558136 msec\nrounds: 43"
          },
          {
            "name": "benchmarks/test_spawn_capture.py::test_spawn_capture_processkit",
            "value": 63.03692706043613,
            "unit": "iter/sec",
            "range": "stddev: 0.00045147068469813536",
            "extra": "mean: 15.86371745312487 msec\nrounds: 64"
          },
          {
            "name": "benchmarks/test_spawn_capture.py::test_spawn_capture_subprocess",
            "value": 65.91788312162215,
            "unit": "iter/sec",
            "range": "stddev: 0.0006737221983738449",
            "extra": "mean: 15.170390076922594 msec\nrounds: 65"
          },
          {
            "name": "benchmarks/test_spawn_capture.py::test_spawn_capture_asyncio_subprocess",
            "value": 64.6275113536856,
            "unit": "iter/sec",
            "range": "stddev: 0.0004972604325338901",
            "extra": "mean: 15.47328651612966 msec\nrounds: 62"
          },
          {
            "name": "benchmarks/test_streaming_throughput.py::test_stdout_lines_throughput",
            "value": 2.4344451205947824,
            "unit": "iter/sec",
            "range": "stddev: 0.018585632288115782",
            "extra": "mean: 410.771223200004 msec\nrounds: 5"
          },
          {
            "name": "benchmarks/test_supervisor.py::test_live_supervisor_session_restarts",
            "value": 8.049222498097654,
            "unit": "iter/sec",
            "range": "stddev: 0.0014159156642035273",
            "extra": "mean: 124.23560166666272 msec\nrounds: 9"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Anton Zhelezniakou",
            "username": "ZelAnton",
            "email": "github@zelanton.net"
          },
          "committer": {
            "name": "Anton Zhelezniakou",
            "username": "ZelAnton",
            "email": "github@zelanton.net"
          },
          "id": "cdc7c3ab78b0346f3d447aa7ce0e1b0181221e28",
          "message": "Gate async completion-order test without timing",
          "timestamp": "2026-08-08T09:29:45Z",
          "url": "https://github.com/ZelAnton/processkit-py/commit/cdc7c3ab78b0346f3d447aa7ce0e1b0181221e28"
        },
        "date": 1786182140833,
        "tool": "pytest",
        "benches": [
          {
            "name": "benchmarks/test_aoutput_as_completed.py::test_aoutput_as_completed_throughput",
            "value": 11.798078157564266,
            "unit": "iter/sec",
            "range": "stddev: 0.003164347203095612",
            "extra": "mean: 84.75956733333352 msec\nrounds: 12"
          },
          {
            "name": "benchmarks/test_lifecycle_events.py::test_lifecycle_events_throughput",
            "value": 19.081460269808407,
            "unit": "iter/sec",
            "range": "stddev: 0.005836189817785043",
            "extra": "mean: 52.40689055555395 msec\nrounds: 18"
          },
          {
            "name": "benchmarks/test_output_all.py::test_output_all_concurrency[1]",
            "value": 67.87217206240675,
            "unit": "iter/sec",
            "range": "stddev: 0.0013374015410615111",
            "extra": "mean: 14.733578867647335 msec\nrounds: 68"
          },
          {
            "name": "benchmarks/test_output_all.py::test_output_all_concurrency[10]",
            "value": 17.87611701128186,
            "unit": "iter/sec",
            "range": "stddev: 0.00132119745839694",
            "extra": "mean: 55.94056021052483 msec\nrounds: 19"
          },
          {
            "name": "benchmarks/test_output_all.py::test_output_all_concurrency[50]",
            "value": 3.43326063401659,
            "unit": "iter/sec",
            "range": "stddev: 0.0021822414161417024",
            "extra": "mean: 291.268303399994 msec\nrounds: 5"
          },
          {
            "name": "benchmarks/test_output_all.py::test_aoutput_all_concurrency[1]",
            "value": 66.4934721942865,
            "unit": "iter/sec",
            "range": "stddev: 0.0005195232635530514",
            "extra": "mean: 15.039070257575236 msec\nrounds: 66"
          },
          {
            "name": "benchmarks/test_output_all.py::test_aoutput_all_concurrency[10]",
            "value": 17.64814945731007,
            "unit": "iter/sec",
            "range": "stddev: 0.0010132609563626772",
            "extra": "mean: 56.66316473684375 msec\nrounds: 19"
          },
          {
            "name": "benchmarks/test_output_all.py::test_aoutput_all_concurrency[50]",
            "value": 3.356514363590057,
            "unit": "iter/sec",
            "range": "stddev: 0.0032913401465276145",
            "extra": "mean: 297.9281157999935 msec\nrounds: 5"
          },
          {
            "name": "benchmarks/test_process_group.py::test_process_group_start_exit",
            "value": 67.93899497243942,
            "unit": "iter/sec",
            "range": "stddev: 0.0002432781678739947",
            "extra": "mean: 14.719087328354895 msec\nrounds: 67"
          },
          {
            "name": "benchmarks/test_pty.py::test_pty_output_relay",
            "value": 46.35591055626247,
            "unit": "iter/sec",
            "range": "stddev: 0.0007671479654747123",
            "extra": "mean: 21.572222139532638 msec\nrounds: 43"
          },
          {
            "name": "benchmarks/test_spawn_capture.py::test_spawn_capture_processkit",
            "value": 65.63187425516324,
            "unit": "iter/sec",
            "range": "stddev: 0.00030414227030697047",
            "extra": "mean: 15.236499206349123 msec\nrounds: 63"
          },
          {
            "name": "benchmarks/test_spawn_capture.py::test_spawn_capture_subprocess",
            "value": 69.55185476942313,
            "unit": "iter/sec",
            "range": "stddev: 0.0002358545869333848",
            "extra": "mean: 14.377761791043234 msec\nrounds: 67"
          },
          {
            "name": "benchmarks/test_spawn_capture.py::test_spawn_capture_asyncio_subprocess",
            "value": 68.0841530578164,
            "unit": "iter/sec",
            "range": "stddev: 0.00020975010010706538",
            "extra": "mean: 14.687705656715886 msec\nrounds: 67"
          },
          {
            "name": "benchmarks/test_streaming_throughput.py::test_stdout_lines_throughput",
            "value": 2.5509138359288572,
            "unit": "iter/sec",
            "range": "stddev: 0.042315553140000975",
            "extra": "mean: 392.0163769999988 msec\nrounds: 5"
          },
          {
            "name": "benchmarks/test_supervisor.py::test_live_supervisor_session_restarts",
            "value": 8.406026894881416,
            "unit": "iter/sec",
            "range": "stddev: 0.0012640904460530168",
            "extra": "mean: 118.96226511110955 msec\nrounds: 9"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Anton Zhelezniakou",
            "username": "ZelAnton",
            "email": "github@zelanton.net"
          },
          "committer": {
            "name": "Anton Zhelezniakou",
            "username": "ZelAnton",
            "email": "github@zelanton.net"
          },
          "id": "35ef455d6db759efa65390ef4841aa7be43b425e",
          "message": "Release v1.5.0",
          "timestamp": "2026-08-08T18:35:47Z",
          "url": "https://github.com/ZelAnton/processkit-py/commit/35ef455d6db759efa65390ef4841aa7be43b425e"
        },
        "date": 1786250220124,
        "tool": "pytest",
        "benches": [
          {
            "name": "benchmarks/test_aoutput_as_completed.py::test_aoutput_as_completed_throughput",
            "value": 11.064083525832476,
            "unit": "iter/sec",
            "range": "stddev: 0.004255186431074822",
            "extra": "mean: 90.38254254545305 msec\nrounds: 11"
          },
          {
            "name": "benchmarks/test_lifecycle_events.py::test_lifecycle_events_throughput",
            "value": 19.210005688149042,
            "unit": "iter/sec",
            "range": "stddev: 0.005121821139491129",
            "extra": "mean: 52.05620530434908 msec\nrounds: 23"
          },
          {
            "name": "benchmarks/test_output_all.py::test_output_all_concurrency[1]",
            "value": 68.91706868188807,
            "unit": "iter/sec",
            "range": "stddev: 0.000270021677023878",
            "extra": "mean: 14.510193470588044 msec\nrounds: 68"
          },
          {
            "name": "benchmarks/test_output_all.py::test_output_all_concurrency[10]",
            "value": 17.885636845102013,
            "unit": "iter/sec",
            "range": "stddev: 0.0013859180825894484",
            "extra": "mean: 55.910785210527756 msec\nrounds: 19"
          },
          {
            "name": "benchmarks/test_output_all.py::test_output_all_concurrency[50]",
            "value": 3.4422411693686144,
            "unit": "iter/sec",
            "range": "stddev: 0.0014330512795218415",
            "extra": "mean: 290.50840740000297 msec\nrounds: 5"
          },
          {
            "name": "benchmarks/test_output_all.py::test_aoutput_all_concurrency[1]",
            "value": 67.78026704805423,
            "unit": "iter/sec",
            "range": "stddev: 0.0002787343578528365",
            "extra": "mean: 14.753556507693151 msec\nrounds: 65"
          },
          {
            "name": "benchmarks/test_output_all.py::test_aoutput_all_concurrency[10]",
            "value": 17.58926320564918,
            "unit": "iter/sec",
            "range": "stddev: 0.0013303631191216888",
            "extra": "mean: 56.85286463157979 msec\nrounds: 19"
          },
          {
            "name": "benchmarks/test_output_all.py::test_aoutput_all_concurrency[50]",
            "value": 3.425116321539938,
            "unit": "iter/sec",
            "range": "stddev: 0.001115685506791583",
            "extra": "mean: 291.9608871999998 msec\nrounds: 5"
          },
          {
            "name": "benchmarks/test_process_group.py::test_process_group_start_exit",
            "value": 67.73075973179888,
            "unit": "iter/sec",
            "range": "stddev: 0.00036184334207277385",
            "extra": "mean: 14.764340514705765 msec\nrounds: 68"
          },
          {
            "name": "benchmarks/test_pty.py::test_pty_output_relay",
            "value": 46.6880184739431,
            "unit": "iter/sec",
            "range": "stddev: 0.0007700406751079373",
            "extra": "mean: 21.418771511112784 msec\nrounds: 45"
          },
          {
            "name": "benchmarks/test_spawn_capture.py::test_spawn_capture_processkit",
            "value": 68.46544548447442,
            "unit": "iter/sec",
            "range": "stddev: 0.00025276613173431586",
            "extra": "mean: 14.605908030303627 msec\nrounds: 66"
          },
          {
            "name": "benchmarks/test_spawn_capture.py::test_spawn_capture_subprocess",
            "value": 70.13414652060574,
            "unit": "iter/sec",
            "range": "stddev: 0.00017063601013154488",
            "extra": "mean: 14.258389808824369 msec\nrounds: 68"
          },
          {
            "name": "benchmarks/test_spawn_capture.py::test_spawn_capture_asyncio_subprocess",
            "value": 67.76520673897475,
            "unit": "iter/sec",
            "range": "stddev: 0.0003254783276683865",
            "extra": "mean: 14.756835375001609 msec\nrounds: 64"
          },
          {
            "name": "benchmarks/test_streaming_throughput.py::test_stdout_lines_throughput",
            "value": 2.4315834578175823,
            "unit": "iter/sec",
            "range": "stddev: 0.028768087871787074",
            "extra": "mean: 411.25464839998926 msec\nrounds: 5"
          },
          {
            "name": "benchmarks/test_supervisor.py::test_live_supervisor_session_restarts",
            "value": 8.578538717588964,
            "unit": "iter/sec",
            "range": "stddev: 0.0008953559314316895",
            "extra": "mean: 116.56996988888737 msec\nrounds: 9"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Anton Zhelezniakou",
            "username": "ZelAnton",
            "email": "github@zelanton.net"
          },
          "committer": {
            "name": "Anton Zhelezniakou",
            "username": "ZelAnton",
            "email": "github@zelanton.net"
          },
          "id": "35ef455d6db759efa65390ef4841aa7be43b425e",
          "message": "Release v1.5.0",
          "timestamp": "2026-08-08T18:35:47Z",
          "url": "https://github.com/ZelAnton/processkit-py/commit/35ef455d6db759efa65390ef4841aa7be43b425e"
        },
        "date": 1786337640144,
        "tool": "pytest",
        "benches": [
          {
            "name": "benchmarks/test_aoutput_as_completed.py::test_aoutput_as_completed_throughput",
            "value": 10.242367445392711,
            "unit": "iter/sec",
            "range": "stddev: 0.013965322335397457",
            "extra": "mean: 97.63367750000285 msec\nrounds: 12"
          },
          {
            "name": "benchmarks/test_lifecycle_events.py::test_lifecycle_events_throughput",
            "value": 19.636724024644273,
            "unit": "iter/sec",
            "range": "stddev: 0.005799176693702032",
            "extra": "mean: 50.924991294117625 msec\nrounds: 17"
          },
          {
            "name": "benchmarks/test_output_all.py::test_output_all_concurrency[1]",
            "value": 67.65257552578075,
            "unit": "iter/sec",
            "range": "stddev: 0.00024604656623753335",
            "extra": "mean: 14.781403253730145 msec\nrounds: 67"
          },
          {
            "name": "benchmarks/test_output_all.py::test_output_all_concurrency[10]",
            "value": 17.620999231419113,
            "unit": "iter/sec",
            "range": "stddev: 0.001953876074718106",
            "extra": "mean: 56.75047066666631 msec\nrounds: 18"
          },
          {
            "name": "benchmarks/test_output_all.py::test_output_all_concurrency[50]",
            "value": 3.404832115675359,
            "unit": "iter/sec",
            "range": "stddev: 0.0018924714905079684",
            "extra": "mean: 293.70023719999097 msec\nrounds: 5"
          },
          {
            "name": "benchmarks/test_output_all.py::test_aoutput_all_concurrency[1]",
            "value": 68.11176299492635,
            "unit": "iter/sec",
            "range": "stddev: 0.00029621086836233916",
            "extra": "mean: 14.681751815387456 msec\nrounds: 65"
          },
          {
            "name": "benchmarks/test_output_all.py::test_aoutput_all_concurrency[10]",
            "value": 17.730932479047837,
            "unit": "iter/sec",
            "range": "stddev: 0.0016505426623058383",
            "extra": "mean: 56.39861305555548 msec\nrounds: 18"
          },
          {
            "name": "benchmarks/test_output_all.py::test_aoutput_all_concurrency[50]",
            "value": 3.443391406609236,
            "unit": "iter/sec",
            "range": "stddev: 0.004980964554196591",
            "extra": "mean: 290.4113653999957 msec\nrounds: 5"
          },
          {
            "name": "benchmarks/test_process_group.py::test_process_group_start_exit",
            "value": 69.5636675434851,
            "unit": "iter/sec",
            "range": "stddev: 0.00020891061182432303",
            "extra": "mean: 14.375320268657308 msec\nrounds: 67"
          },
          {
            "name": "benchmarks/test_pty.py::test_pty_output_relay",
            "value": 48.57807002045807,
            "unit": "iter/sec",
            "range": "stddev: 0.0004941916655955105",
            "extra": "mean: 20.585420531916192 msec\nrounds: 47"
          },
          {
            "name": "benchmarks/test_spawn_capture.py::test_spawn_capture_processkit",
            "value": 69.66005750473605,
            "unit": "iter/sec",
            "range": "stddev: 0.0002913057275362694",
            "extra": "mean: 14.355428861539657 msec\nrounds: 65"
          },
          {
            "name": "benchmarks/test_spawn_capture.py::test_spawn_capture_subprocess",
            "value": 71.00893753992354,
            "unit": "iter/sec",
            "range": "stddev: 0.0001358878153577122",
            "extra": "mean: 14.082734295774632 msec\nrounds: 71"
          },
          {
            "name": "benchmarks/test_spawn_capture.py::test_spawn_capture_asyncio_subprocess",
            "value": 68.95024910829129,
            "unit": "iter/sec",
            "range": "stddev: 0.0002657213267535142",
            "extra": "mean: 14.503210835822053 msec\nrounds: 67"
          },
          {
            "name": "benchmarks/test_streaming_throughput.py::test_stdout_lines_throughput",
            "value": 2.514856447821782,
            "unit": "iter/sec",
            "range": "stddev: 0.039015645278276834",
            "extra": "mean: 397.6370106000047 msec\nrounds: 5"
          },
          {
            "name": "benchmarks/test_supervisor.py::test_live_supervisor_session_restarts",
            "value": 8.783618123559021,
            "unit": "iter/sec",
            "range": "stddev: 0.0007305036016874084",
            "extra": "mean: 113.8483009999997 msec\nrounds: 9"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Anton Zhelezniakou",
            "username": "ZelAnton",
            "email": "github@zelanton.net"
          },
          "committer": {
            "name": "Anton Zhelezniakou",
            "username": "ZelAnton",
            "email": "github@zelanton.net"
          },
          "id": "35ef455d6db759efa65390ef4841aa7be43b425e",
          "message": "Release v1.5.0",
          "timestamp": "2026-08-08T18:35:47Z",
          "url": "https://github.com/ZelAnton/processkit-py/commit/35ef455d6db759efa65390ef4841aa7be43b425e"
        },
        "date": 1786423215483,
        "tool": "pytest",
        "benches": [
          {
            "name": "benchmarks/test_aoutput_as_completed.py::test_aoutput_as_completed_throughput",
            "value": 11.45311423070249,
            "unit": "iter/sec",
            "range": "stddev: 0.004720621457200148",
            "extra": "mean: 87.31249683333193 msec\nrounds: 12"
          },
          {
            "name": "benchmarks/test_lifecycle_events.py::test_lifecycle_events_throughput",
            "value": 19.627816514521626,
            "unit": "iter/sec",
            "range": "stddev: 0.004752292154714444",
            "extra": "mean: 50.94810211111107 msec\nrounds: 18"
          },
          {
            "name": "benchmarks/test_output_all.py::test_output_all_concurrency[1]",
            "value": 69.71573248094904,
            "unit": "iter/sec",
            "range": "stddev: 0.00024347592493356092",
            "extra": "mean: 14.343964617645899 msec\nrounds: 68"
          },
          {
            "name": "benchmarks/test_output_all.py::test_output_all_concurrency[10]",
            "value": 18.18706855355774,
            "unit": "iter/sec",
            "range": "stddev: 0.0013481347747122583",
            "extra": "mean: 54.984122210524184 msec\nrounds: 19"
          },
          {
            "name": "benchmarks/test_output_all.py::test_output_all_concurrency[50]",
            "value": 3.459898905670601,
            "unit": "iter/sec",
            "range": "stddev: 0.0036505802071407",
            "extra": "mean: 289.0257857999984 msec\nrounds: 5"
          },
          {
            "name": "benchmarks/test_output_all.py::test_aoutput_all_concurrency[1]",
            "value": 67.44031760269178,
            "unit": "iter/sec",
            "range": "stddev: 0.00028036440538478267",
            "extra": "mean: 14.827925424243354 msec\nrounds: 66"
          },
          {
            "name": "benchmarks/test_output_all.py::test_aoutput_all_concurrency[10]",
            "value": 17.323597902477754,
            "unit": "iter/sec",
            "range": "stddev: 0.004334090136908636",
            "extra": "mean: 57.724729333331645 msec\nrounds: 18"
          },
          {
            "name": "benchmarks/test_output_all.py::test_aoutput_all_concurrency[50]",
            "value": 3.4450068689166087,
            "unit": "iter/sec",
            "range": "stddev: 0.003087926127302041",
            "extra": "mean: 290.27518319999217 msec\nrounds: 5"
          },
          {
            "name": "benchmarks/test_process_group.py::test_process_group_start_exit",
            "value": 68.8328337864718,
            "unit": "iter/sec",
            "range": "stddev: 0.00038753427854032506",
            "extra": "mean: 14.527950470586859 msec\nrounds: 68"
          },
          {
            "name": "benchmarks/test_pty.py::test_pty_output_relay",
            "value": 49.174213469166766,
            "unit": "iter/sec",
            "range": "stddev: 0.00040685459969471273",
            "extra": "mean: 20.33586161224562 msec\nrounds: 49"
          },
          {
            "name": "benchmarks/test_spawn_capture.py::test_spawn_capture_processkit",
            "value": 69.49855942108898,
            "unit": "iter/sec",
            "range": "stddev: 0.00032037805604312626",
            "extra": "mean: 14.388787455881497 msec\nrounds: 68"
          },
          {
            "name": "benchmarks/test_spawn_capture.py::test_spawn_capture_subprocess",
            "value": 70.61623479376067,
            "unit": "iter/sec",
            "range": "stddev: 0.0000891390222069434",
            "extra": "mean: 14.16104955072393 msec\nrounds: 69"
          },
          {
            "name": "benchmarks/test_spawn_capture.py::test_spawn_capture_asyncio_subprocess",
            "value": 68.69573536339796,
            "unit": "iter/sec",
            "range": "stddev: 0.0003741238514875515",
            "extra": "mean: 14.556944397058073 msec\nrounds: 68"
          },
          {
            "name": "benchmarks/test_streaming_throughput.py::test_stdout_lines_throughput",
            "value": 2.3551747499461535,
            "unit": "iter/sec",
            "range": "stddev: 0.010991637579556983",
            "extra": "mean: 424.5969434000017 msec\nrounds: 5"
          },
          {
            "name": "benchmarks/test_supervisor.py::test_live_supervisor_session_restarts",
            "value": 8.81584909589042,
            "unit": "iter/sec",
            "range": "stddev: 0.000534779100109711",
            "extra": "mean: 113.43206866666516 msec\nrounds: 9"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Anton Zhelezniakou",
            "username": "ZelAnton",
            "email": "github@zelanton.net"
          },
          "committer": {
            "name": "Anton Zhelezniakou",
            "username": "ZelAnton",
            "email": "github@zelanton.net"
          },
          "id": "35ef455d6db759efa65390ef4841aa7be43b425e",
          "message": "Release v1.5.0",
          "timestamp": "2026-08-08T18:35:47Z",
          "url": "https://github.com/ZelAnton/processkit-py/commit/35ef455d6db759efa65390ef4841aa7be43b425e"
        },
        "date": 1786510938284,
        "tool": "pytest",
        "benches": [
          {
            "name": "benchmarks/test_aoutput_as_completed.py::test_aoutput_as_completed_throughput",
            "value": 11.432126863576807,
            "unit": "iter/sec",
            "range": "stddev: 0.002025340050373926",
            "extra": "mean: 87.47278716666784 msec\nrounds: 12"
          },
          {
            "name": "benchmarks/test_lifecycle_events.py::test_lifecycle_events_throughput",
            "value": 20.30293632299238,
            "unit": "iter/sec",
            "range": "stddev: 0.004114508466199003",
            "extra": "mean: 49.25395933333713 msec\nrounds: 24"
          },
          {
            "name": "benchmarks/test_output_all.py::test_output_all_concurrency[1]",
            "value": 68.943505314214,
            "unit": "iter/sec",
            "range": "stddev: 0.00022663273434479422",
            "extra": "mean: 14.504629485292957 msec\nrounds: 68"
          },
          {
            "name": "benchmarks/test_output_all.py::test_output_all_concurrency[10]",
            "value": 18.03862121969605,
            "unit": "iter/sec",
            "range": "stddev: 0.0015090856282889422",
            "extra": "mean: 55.436609473684044 msec\nrounds: 19"
          },
          {
            "name": "benchmarks/test_output_all.py::test_output_all_concurrency[50]",
            "value": 3.4148237936613963,
            "unit": "iter/sec",
            "range": "stddev: 0.00320836034183524",
            "extra": "mean: 292.8408786000034 msec\nrounds: 5"
          },
          {
            "name": "benchmarks/test_output_all.py::test_aoutput_all_concurrency[1]",
            "value": 65.78993267915992,
            "unit": "iter/sec",
            "range": "stddev: 0.000404038709141969",
            "extra": "mean: 15.199893954546742 msec\nrounds: 66"
          },
          {
            "name": "benchmarks/test_output_all.py::test_aoutput_all_concurrency[10]",
            "value": 17.516703909385555,
            "unit": "iter/sec",
            "range": "stddev: 0.001176234750050715",
            "extra": "mean: 57.08836577777592 msec\nrounds: 18"
          },
          {
            "name": "benchmarks/test_output_all.py::test_aoutput_all_concurrency[50]",
            "value": 3.3953472940791944,
            "unit": "iter/sec",
            "range": "stddev: 0.002961274601321124",
            "extra": "mean: 294.5206818000031 msec\nrounds: 5"
          },
          {
            "name": "benchmarks/test_process_group.py::test_process_group_start_exit",
            "value": 67.22089548091245,
            "unit": "iter/sec",
            "range": "stddev: 0.0003876914173183503",
            "extra": "mean: 14.876326666667996 msec\nrounds: 66"
          },
          {
            "name": "benchmarks/test_pty.py::test_pty_output_relay",
            "value": 46.86938533739119,
            "unit": "iter/sec",
            "range": "stddev: 0.00039936858203290824",
            "extra": "mean: 21.335888934780325 msec\nrounds: 46"
          },
          {
            "name": "benchmarks/test_spawn_capture.py::test_spawn_capture_processkit",
            "value": 65.84231427495483,
            "unit": "iter/sec",
            "range": "stddev: 0.0003522790892889755",
            "extra": "mean: 15.187801507462822 msec\nrounds: 67"
          },
          {
            "name": "benchmarks/test_spawn_capture.py::test_spawn_capture_subprocess",
            "value": 67.84908317089746,
            "unit": "iter/sec",
            "range": "stddev: 0.00038002250197182775",
            "extra": "mean: 14.738592671638788 msec\nrounds: 67"
          },
          {
            "name": "benchmarks/test_spawn_capture.py::test_spawn_capture_asyncio_subprocess",
            "value": 67.00552842513771,
            "unit": "iter/sec",
            "range": "stddev: 0.0002673266419658283",
            "extra": "mean: 14.924141686566287 msec\nrounds: 67"
          },
          {
            "name": "benchmarks/test_streaming_throughput.py::test_stdout_lines_throughput",
            "value": 2.6681108987317113,
            "unit": "iter/sec",
            "range": "stddev: 0.03575100313369297",
            "extra": "mean: 374.7970148000036 msec\nrounds: 5"
          },
          {
            "name": "benchmarks/test_supervisor.py::test_live_supervisor_session_restarts",
            "value": 8.547463689303372,
            "unit": "iter/sec",
            "range": "stddev: 0.0012025799998039027",
            "extra": "mean: 116.99376988888982 msec\nrounds: 9"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Anton Zhelezniakou",
            "username": "ZelAnton",
            "email": "github@zelanton.net"
          },
          "committer": {
            "name": "Anton Zhelezniakou",
            "username": "ZelAnton",
            "email": "github@zelanton.net"
          },
          "id": "35ef455d6db759efa65390ef4841aa7be43b425e",
          "message": "Release v1.5.0",
          "timestamp": "2026-08-08T18:35:47Z",
          "url": "https://github.com/ZelAnton/processkit-py/commit/35ef455d6db759efa65390ef4841aa7be43b425e"
        },
        "date": 1786597442273,
        "tool": "pytest",
        "benches": [
          {
            "name": "benchmarks/test_aoutput_as_completed.py::test_aoutput_as_completed_throughput",
            "value": 10.834361913180304,
            "unit": "iter/sec",
            "range": "stddev: 0.00993367676629454",
            "extra": "mean: 92.29892890909173 msec\nrounds: 11"
          },
          {
            "name": "benchmarks/test_lifecycle_events.py::test_lifecycle_events_throughput",
            "value": 19.121196991922936,
            "unit": "iter/sec",
            "range": "stddev: 0.005451879463319609",
            "extra": "mean: 52.29798115789582 msec\nrounds: 19"
          },
          {
            "name": "benchmarks/test_output_all.py::test_output_all_concurrency[1]",
            "value": 65.51251651048774,
            "unit": "iter/sec",
            "range": "stddev: 0.00036670417856474256",
            "extra": "mean: 15.264258698410895 msec\nrounds: 63"
          },
          {
            "name": "benchmarks/test_output_all.py::test_output_all_concurrency[10]",
            "value": 17.168343008475667,
            "unit": "iter/sec",
            "range": "stddev: 0.0014198295329219837",
            "extra": "mean: 58.24673933333694 msec\nrounds: 18"
          },
          {
            "name": "benchmarks/test_output_all.py::test_output_all_concurrency[50]",
            "value": 3.333985158548945,
            "unit": "iter/sec",
            "range": "stddev: 0.0029426647597925013",
            "extra": "mean: 299.94134720000716 msec\nrounds: 5"
          },
          {
            "name": "benchmarks/test_output_all.py::test_aoutput_all_concurrency[1]",
            "value": 64.52645883768602,
            "unit": "iter/sec",
            "range": "stddev: 0.00040353391591495643",
            "extra": "mean: 15.49751866153796 msec\nrounds: 65"
          },
          {
            "name": "benchmarks/test_output_all.py::test_aoutput_all_concurrency[10]",
            "value": 16.956223456608996,
            "unit": "iter/sec",
            "range": "stddev: 0.0019636614369285036",
            "extra": "mean: 58.97539641176596 msec\nrounds: 17"
          },
          {
            "name": "benchmarks/test_output_all.py::test_aoutput_all_concurrency[50]",
            "value": 3.360862462481651,
            "unit": "iter/sec",
            "range": "stddev: 0.0017845945295176472",
            "extra": "mean: 297.5426728000059 msec\nrounds: 5"
          },
          {
            "name": "benchmarks/test_process_group.py::test_process_group_start_exit",
            "value": 65.12501886565886,
            "unit": "iter/sec",
            "range": "stddev: 0.0002946272157220183",
            "extra": "mean: 15.355081924242036 msec\nrounds: 66"
          },
          {
            "name": "benchmarks/test_pty.py::test_pty_output_relay",
            "value": 45.16949527883588,
            "unit": "iter/sec",
            "range": "stddev: 0.0005728264131333994",
            "extra": "mean: 22.138834933330525 msec\nrounds: 45"
          },
          {
            "name": "benchmarks/test_spawn_capture.py::test_spawn_capture_processkit",
            "value": 64.48923441288021,
            "unit": "iter/sec",
            "range": "stddev: 0.00017695701075243122",
            "extra": "mean: 15.50646412698417 msec\nrounds: 63"
          },
          {
            "name": "benchmarks/test_spawn_capture.py::test_spawn_capture_subprocess",
            "value": 68.37816860688116,
            "unit": "iter/sec",
            "range": "stddev: 0.00018757286974854033",
            "extra": "mean: 14.62455079411656 msec\nrounds: 68"
          },
          {
            "name": "benchmarks/test_spawn_capture.py::test_spawn_capture_asyncio_subprocess",
            "value": 65.89446579578426,
            "unit": "iter/sec",
            "range": "stddev: 0.00040443206062115787",
            "extra": "mean: 15.175781272726809 msec\nrounds: 66"
          },
          {
            "name": "benchmarks/test_streaming_throughput.py::test_stdout_lines_throughput",
            "value": 2.5321949084710953,
            "unit": "iter/sec",
            "range": "stddev: 0.03676876470088709",
            "extra": "mean: 394.9143080000056 msec\nrounds: 5"
          },
          {
            "name": "benchmarks/test_supervisor.py::test_live_supervisor_session_restarts",
            "value": 8.295396128792985,
            "unit": "iter/sec",
            "range": "stddev: 0.0007466403591569216",
            "extra": "mean: 120.54879411111428 msec\nrounds: 9"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Anton Zhelezniakou",
            "username": "ZelAnton",
            "email": "github@zelanton.net"
          },
          "committer": {
            "name": "Anton Zhelezniakou",
            "username": "ZelAnton",
            "email": "github@zelanton.net"
          },
          "id": "35ef455d6db759efa65390ef4841aa7be43b425e",
          "message": "Release v1.5.0",
          "timestamp": "2026-08-08T18:35:47Z",
          "url": "https://github.com/ZelAnton/processkit-py/commit/35ef455d6db759efa65390ef4841aa7be43b425e"
        },
        "date": 1786683707711,
        "tool": "pytest",
        "benches": [
          {
            "name": "benchmarks/test_aoutput_as_completed.py::test_aoutput_as_completed_throughput",
            "value": 14.306880761043724,
            "unit": "iter/sec",
            "range": "stddev: 0.0028179722301282647",
            "extra": "mean: 69.89643771428534 msec\nrounds: 14"
          },
          {
            "name": "benchmarks/test_lifecycle_events.py::test_lifecycle_events_throughput",
            "value": 29.01651485485676,
            "unit": "iter/sec",
            "range": "stddev: 0.002111894227169247",
            "extra": "mean: 34.463132633332805 msec\nrounds: 30"
          },
          {
            "name": "benchmarks/test_output_all.py::test_output_all_concurrency[1]",
            "value": 77.0063423636712,
            "unit": "iter/sec",
            "range": "stddev: 0.0004954708789663286",
            "extra": "mean: 12.985943356163919 msec\nrounds: 73"
          },
          {
            "name": "benchmarks/test_output_all.py::test_output_all_concurrency[10]",
            "value": 22.612455615388132,
            "unit": "iter/sec",
            "range": "stddev: 0.0016317860537492768",
            "extra": "mean: 44.22341460869399 msec\nrounds: 23"
          },
          {
            "name": "benchmarks/test_output_all.py::test_output_all_concurrency[50]",
            "value": 4.254132466830751,
            "unit": "iter/sec",
            "range": "stddev: 0.0101040297396081",
            "extra": "mean: 235.06555280000043 msec\nrounds: 5"
          },
          {
            "name": "benchmarks/test_output_all.py::test_aoutput_all_concurrency[1]",
            "value": 80.94484064039527,
            "unit": "iter/sec",
            "range": "stddev: 0.0005871660338085684",
            "extra": "mean: 12.3540918987362 msec\nrounds: 79"
          },
          {
            "name": "benchmarks/test_output_all.py::test_aoutput_all_concurrency[10]",
            "value": 21.923877207070298,
            "unit": "iter/sec",
            "range": "stddev: 0.0020599528524491853",
            "extra": "mean: 45.61237004545469 msec\nrounds: 22"
          },
          {
            "name": "benchmarks/test_output_all.py::test_aoutput_all_concurrency[50]",
            "value": 4.289817959893193,
            "unit": "iter/sec",
            "range": "stddev: 0.0031218024955068425",
            "extra": "mean: 233.11012480000386 msec\nrounds: 5"
          },
          {
            "name": "benchmarks/test_process_group.py::test_process_group_start_exit",
            "value": 80.71672444647167,
            "unit": "iter/sec",
            "range": "stddev: 0.00047597716792787754",
            "extra": "mean: 12.389006204818964 msec\nrounds: 83"
          },
          {
            "name": "benchmarks/test_pty.py::test_pty_output_relay",
            "value": 55.44305375905031,
            "unit": "iter/sec",
            "range": "stddev: 0.0008533135707612489",
            "extra": "mean: 18.03652454545334 msec\nrounds: 55"
          },
          {
            "name": "benchmarks/test_spawn_capture.py::test_spawn_capture_processkit",
            "value": 78.9096231381882,
            "unit": "iter/sec",
            "range": "stddev: 0.0005016712699428019",
            "extra": "mean: 12.672725584416732 msec\nrounds: 77"
          },
          {
            "name": "benchmarks/test_spawn_capture.py::test_spawn_capture_subprocess",
            "value": 81.55442581557442,
            "unit": "iter/sec",
            "range": "stddev: 0.0007470094578408598",
            "extra": "mean: 12.261750236110794 msec\nrounds: 72"
          },
          {
            "name": "benchmarks/test_spawn_capture.py::test_spawn_capture_asyncio_subprocess",
            "value": 80.85818866146873,
            "unit": "iter/sec",
            "range": "stddev: 0.0003581504890555776",
            "extra": "mean: 12.367331207315667 msec\nrounds: 82"
          },
          {
            "name": "benchmarks/test_streaming_throughput.py::test_stdout_lines_throughput",
            "value": 4.302422961636109,
            "unit": "iter/sec",
            "range": "stddev: 0.002880953653468645",
            "extra": "mean: 232.42717160000552 msec\nrounds: 5"
          },
          {
            "name": "benchmarks/test_supervisor.py::test_live_supervisor_session_restarts",
            "value": 10.252178816575995,
            "unit": "iter/sec",
            "range": "stddev: 0.0018970244621053943",
            "extra": "mean: 97.54024172726811 msec\nrounds: 11"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Anton Zhelezniakou",
            "username": "ZelAnton",
            "email": "github@zelanton.net"
          },
          "committer": {
            "name": "Anton Zhelezniakou",
            "username": "ZelAnton",
            "email": "github@zelanton.net"
          },
          "id": "7ff1bbc1d997c87a319d48005979b7cfa28f21e2",
          "message": "Fix CI after dependency updates",
          "timestamp": "2026-08-14T09:49:30Z",
          "url": "https://github.com/ZelAnton/processkit-py/commit/7ff1bbc1d997c87a319d48005979b7cfa28f21e2"
        },
        "date": 1786766055037,
        "tool": "pytest",
        "benches": [
          {
            "name": "benchmarks/test_aoutput_as_completed.py::test_aoutput_as_completed_throughput",
            "value": 13.798199429195714,
            "unit": "iter/sec",
            "range": "stddev: 0.0030022171623124184",
            "extra": "mean: 72.47322414286117 msec\nrounds: 14"
          },
          {
            "name": "benchmarks/test_lifecycle_events.py::test_lifecycle_events_throughput",
            "value": 25.66515400070293,
            "unit": "iter/sec",
            "range": "stddev: 0.002774608982386989",
            "extra": "mean: 38.96333526666591 msec\nrounds: 30"
          },
          {
            "name": "benchmarks/test_output_all.py::test_output_all_concurrency[1]",
            "value": 76.29758601660205,
            "unit": "iter/sec",
            "range": "stddev: 0.0009866194169448456",
            "extra": "mean: 13.106574561643457 msec\nrounds: 73"
          },
          {
            "name": "benchmarks/test_output_all.py::test_output_all_concurrency[10]",
            "value": 21.002160976399733,
            "unit": "iter/sec",
            "range": "stddev: 0.0014615039477501542",
            "extra": "mean: 47.614147949999364 msec\nrounds: 20"
          },
          {
            "name": "benchmarks/test_output_all.py::test_output_all_concurrency[50]",
            "value": 4.153503314736504,
            "unit": "iter/sec",
            "range": "stddev: 0.008066728698921872",
            "extra": "mean: 240.76061200000254 msec\nrounds: 5"
          },
          {
            "name": "benchmarks/test_output_all.py::test_aoutput_all_concurrency[1]",
            "value": 77.6938904286254,
            "unit": "iter/sec",
            "range": "stddev: 0.0007546766133745768",
            "extra": "mean: 12.871024922077552 msec\nrounds: 77"
          },
          {
            "name": "benchmarks/test_output_all.py::test_aoutput_all_concurrency[10]",
            "value": 20.189318321358915,
            "unit": "iter/sec",
            "range": "stddev: 0.0017077329160398206",
            "extra": "mean: 49.53114236363634 msec\nrounds: 22"
          },
          {
            "name": "benchmarks/test_output_all.py::test_aoutput_all_concurrency[50]",
            "value": 3.9653209713914945,
            "unit": "iter/sec",
            "range": "stddev: 0.009268661194830628",
            "extra": "mean: 252.18639479998618 msec\nrounds: 5"
          },
          {
            "name": "benchmarks/test_process_group.py::test_process_group_start_exit",
            "value": 81.35350901731356,
            "unit": "iter/sec",
            "range": "stddev: 0.0005461182693556913",
            "extra": "mean: 12.292032784808104 msec\nrounds: 79"
          },
          {
            "name": "benchmarks/test_pty.py::test_pty_output_relay",
            "value": 58.20674324875733,
            "unit": "iter/sec",
            "range": "stddev: 0.0008616907877295395",
            "extra": "mean: 17.180140035086904 msec\nrounds: 57"
          },
          {
            "name": "benchmarks/test_spawn_capture.py::test_spawn_capture_processkit",
            "value": 77.87878751126352,
            "unit": "iter/sec",
            "range": "stddev: 0.00046136347419931963",
            "extra": "mean: 12.84046698666657 msec\nrounds: 75"
          },
          {
            "name": "benchmarks/test_spawn_capture.py::test_spawn_capture_subprocess",
            "value": 81.67066577725544,
            "unit": "iter/sec",
            "range": "stddev: 0.0005847113404681317",
            "extra": "mean: 12.244298371796685 msec\nrounds: 78"
          },
          {
            "name": "benchmarks/test_spawn_capture.py::test_spawn_capture_asyncio_subprocess",
            "value": 80.07806787345343,
            "unit": "iter/sec",
            "range": "stddev: 0.000550069856236382",
            "extra": "mean: 12.487813786669903 msec\nrounds: 75"
          },
          {
            "name": "benchmarks/test_streaming_throughput.py::test_stdout_lines_throughput",
            "value": 3.618035604732395,
            "unit": "iter/sec",
            "range": "stddev: 0.010212336615599275",
            "extra": "mean: 276.3930787999982 msec\nrounds: 5"
          },
          {
            "name": "benchmarks/test_supervisor.py::test_live_supervisor_session_restarts",
            "value": 9.496179972157357,
            "unit": "iter/sec",
            "range": "stddev: 0.0015044019663693529",
            "extra": "mean: 105.30550210000058 msec\nrounds: 10"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Anton Zhelezniakou",
            "username": "ZelAnton",
            "email": "github@zelanton.net"
          },
          "committer": {
            "name": "Anton Zhelezniakou",
            "username": "ZelAnton",
            "email": "github@zelanton.net"
          },
          "id": "7ff1bbc1d997c87a319d48005979b7cfa28f21e2",
          "message": "Fix CI after dependency updates",
          "timestamp": "2026-08-14T09:49:30Z",
          "url": "https://github.com/ZelAnton/processkit-py/commit/7ff1bbc1d997c87a319d48005979b7cfa28f21e2"
        },
        "date": 1786852775038,
        "tool": "pytest",
        "benches": [
          {
            "name": "benchmarks/test_aoutput_as_completed.py::test_aoutput_as_completed_throughput",
            "value": 11.187631819436307,
            "unit": "iter/sec",
            "range": "stddev: 0.0032468433970847892",
            "extra": "mean: 89.38442166667453 msec\nrounds: 12"
          },
          {
            "name": "benchmarks/test_lifecycle_events.py::test_lifecycle_events_throughput",
            "value": 23.043077139343424,
            "unit": "iter/sec",
            "range": "stddev: 0.00128124171674976",
            "extra": "mean: 43.3969818333253 msec\nrounds: 24"
          },
          {
            "name": "benchmarks/test_output_all.py::test_output_all_concurrency[1]",
            "value": 62.108793959251976,
            "unit": "iter/sec",
            "range": "stddev: 0.00036436431293765945",
            "extra": "mean: 16.100779555566238 msec\nrounds: 63"
          },
          {
            "name": "benchmarks/test_output_all.py::test_output_all_concurrency[10]",
            "value": 17.861366893218705,
            "unit": "iter/sec",
            "range": "stddev: 0.0013096033381814341",
            "extra": "mean: 55.98675655555022 msec\nrounds: 18"
          },
          {
            "name": "benchmarks/test_output_all.py::test_output_all_concurrency[50]",
            "value": 3.411200320943405,
            "unit": "iter/sec",
            "range": "stddev: 0.0012832374859814857",
            "extra": "mean: 293.15194239998164 msec\nrounds: 5"
          },
          {
            "name": "benchmarks/test_output_all.py::test_aoutput_all_concurrency[1]",
            "value": 61.19206138138047,
            "unit": "iter/sec",
            "range": "stddev: 0.0004377067505147769",
            "extra": "mean: 16.341989098348634 msec\nrounds: 61"
          },
          {
            "name": "benchmarks/test_output_all.py::test_aoutput_all_concurrency[10]",
            "value": 17.11121066906735,
            "unit": "iter/sec",
            "range": "stddev: 0.0021199556848293466",
            "extra": "mean: 58.44121841172476 msec\nrounds: 17"
          },
          {
            "name": "benchmarks/test_output_all.py::test_aoutput_all_concurrency[50]",
            "value": 3.3610695108173805,
            "unit": "iter/sec",
            "range": "stddev: 0.0028591761810251035",
            "extra": "mean: 297.52434360002553 msec\nrounds: 5"
          },
          {
            "name": "benchmarks/test_process_group.py::test_process_group_start_exit",
            "value": 62.66110094453041,
            "unit": "iter/sec",
            "range": "stddev: 0.00034389232711008413",
            "extra": "mean: 15.958864190484485 msec\nrounds: 63"
          },
          {
            "name": "benchmarks/test_pty.py::test_pty_output_relay",
            "value": 44.037838105119754,
            "unit": "iter/sec",
            "range": "stddev: 0.0003214660693103773",
            "extra": "mean: 22.707745044453986 msec\nrounds: 45"
          },
          {
            "name": "benchmarks/test_spawn_capture.py::test_spawn_capture_processkit",
            "value": 61.98053769177021,
            "unit": "iter/sec",
            "range": "stddev: 0.00034583445671379064",
            "extra": "mean: 16.134096883331495 msec\nrounds: 60"
          },
          {
            "name": "benchmarks/test_spawn_capture.py::test_spawn_capture_subprocess",
            "value": 64.03299630466864,
            "unit": "iter/sec",
            "range": "stddev: 0.0002624674169541212",
            "extra": "mean: 15.61694841269032 msec\nrounds: 63"
          },
          {
            "name": "benchmarks/test_spawn_capture.py::test_spawn_capture_asyncio_subprocess",
            "value": 61.65737248656394,
            "unit": "iter/sec",
            "range": "stddev: 0.00047688896686246104",
            "extra": "mean: 16.21866063491296 msec\nrounds: 63"
          },
          {
            "name": "benchmarks/test_streaming_throughput.py::test_stdout_lines_throughput",
            "value": 3.295971018869416,
            "unit": "iter/sec",
            "range": "stddev: 0.021147587376482858",
            "extra": "mean: 303.40072600001804 msec\nrounds: 5"
          },
          {
            "name": "benchmarks/test_supervisor.py::test_live_supervisor_session_restarts",
            "value": 8.13660138110829,
            "unit": "iter/sec",
            "range": "stddev: 0.0025592929008856",
            "extra": "mean: 122.90143674997012 msec\nrounds: 8"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Anton Zhelezniakou",
            "username": "ZelAnton",
            "email": "github@zelanton.net"
          },
          "committer": {
            "name": "Anton Zhelezniakou",
            "username": "ZelAnton",
            "email": "github@zelanton.net"
          },
          "id": "7ff1bbc1d997c87a319d48005979b7cfa28f21e2",
          "message": "Fix CI after dependency updates",
          "timestamp": "2026-08-14T09:49:30Z",
          "url": "https://github.com/ZelAnton/processkit-py/commit/7ff1bbc1d997c87a319d48005979b7cfa28f21e2"
        },
        "date": 1786939334294,
        "tool": "pytest",
        "benches": [
          {
            "name": "benchmarks/test_aoutput_as_completed.py::test_aoutput_as_completed_throughput",
            "value": 11.648750994416908,
            "unit": "iter/sec",
            "range": "stddev: 0.0027002826281624973",
            "extra": "mean: 85.84611350000415 msec\nrounds: 12"
          },
          {
            "name": "benchmarks/test_lifecycle_events.py::test_lifecycle_events_throughput",
            "value": 18.673704367554397,
            "unit": "iter/sec",
            "range": "stddev: 0.005847908919682296",
            "extra": "mean: 53.55123869999261 msec\nrounds: 20"
          },
          {
            "name": "benchmarks/test_output_all.py::test_output_all_concurrency[1]",
            "value": 67.32018949705005,
            "unit": "iter/sec",
            "range": "stddev: 0.00027900377203747464",
            "extra": "mean: 14.85438480596998 msec\nrounds: 67"
          },
          {
            "name": "benchmarks/test_output_all.py::test_output_all_concurrency[10]",
            "value": 17.925646783327807,
            "unit": "iter/sec",
            "range": "stddev: 0.001304494578965226",
            "extra": "mean: 55.78599266666768 msec\nrounds: 18"
          },
          {
            "name": "benchmarks/test_output_all.py::test_output_all_concurrency[50]",
            "value": 3.418664636213193,
            "unit": "iter/sec",
            "range": "stddev: 0.0014331528747639037",
            "extra": "mean: 292.5118742000052 msec\nrounds: 5"
          },
          {
            "name": "benchmarks/test_output_all.py::test_aoutput_all_concurrency[1]",
            "value": 63.678914626327014,
            "unit": "iter/sec",
            "range": "stddev: 0.0005425769105888095",
            "extra": "mean: 15.703785246153776 msec\nrounds: 65"
          },
          {
            "name": "benchmarks/test_output_all.py::test_aoutput_all_concurrency[10]",
            "value": 17.207562280431038,
            "unit": "iter/sec",
            "range": "stddev: 0.0009062860014450871",
            "extra": "mean: 58.113984055558554 msec\nrounds: 18"
          },
          {
            "name": "benchmarks/test_output_all.py::test_aoutput_all_concurrency[50]",
            "value": 3.3482016522320683,
            "unit": "iter/sec",
            "range": "stddev: 0.0013130190541285852",
            "extra": "mean: 298.66779359999214 msec\nrounds: 5"
          },
          {
            "name": "benchmarks/test_process_group.py::test_process_group_start_exit",
            "value": 66.87043191798415,
            "unit": "iter/sec",
            "range": "stddev: 0.0004189483380827785",
            "extra": "mean: 14.954292522388505 msec\nrounds: 67"
          },
          {
            "name": "benchmarks/test_pty.py::test_pty_output_relay",
            "value": 47.1209432496618,
            "unit": "iter/sec",
            "range": "stddev: 0.0005727330831033448",
            "extra": "mean: 21.22198604348136 msec\nrounds: 46"
          },
          {
            "name": "benchmarks/test_spawn_capture.py::test_spawn_capture_processkit",
            "value": 65.82068385529934,
            "unit": "iter/sec",
            "range": "stddev: 0.00026900706120056467",
            "extra": "mean: 15.192792621213224 msec\nrounds: 66"
          },
          {
            "name": "benchmarks/test_spawn_capture.py::test_spawn_capture_subprocess",
            "value": 67.92387180746985,
            "unit": "iter/sec",
            "range": "stddev: 0.00037194683742808733",
            "extra": "mean: 14.722364514709925 msec\nrounds: 68"
          },
          {
            "name": "benchmarks/test_spawn_capture.py::test_spawn_capture_asyncio_subprocess",
            "value": 64.04971316696762,
            "unit": "iter/sec",
            "range": "stddev: 0.0006656481619527752",
            "extra": "mean: 15.612872416667281 msec\nrounds: 60"
          },
          {
            "name": "benchmarks/test_streaming_throughput.py::test_stdout_lines_throughput",
            "value": 2.54776816909661,
            "unit": "iter/sec",
            "range": "stddev: 0.03481969294643354",
            "extra": "mean: 392.5003899999979 msec\nrounds: 5"
          },
          {
            "name": "benchmarks/test_supervisor.py::test_live_supervisor_session_restarts",
            "value": 8.368133323763578,
            "unit": "iter/sec",
            "range": "stddev: 0.001712102683318659",
            "extra": "mean: 119.50096411110343 msec\nrounds: 9"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Anton Zhelezniakou",
            "username": "ZelAnton",
            "email": "github@zelanton.net"
          },
          "committer": {
            "name": "Anton Zhelezniakou",
            "username": "ZelAnton",
            "email": "github@zelanton.net"
          },
          "id": "7ff1bbc1d997c87a319d48005979b7cfa28f21e2",
          "message": "Fix CI after dependency updates",
          "timestamp": "2026-08-14T09:49:30Z",
          "url": "https://github.com/ZelAnton/processkit-py/commit/7ff1bbc1d997c87a319d48005979b7cfa28f21e2"
        },
        "date": 1787025477961,
        "tool": "pytest",
        "benches": [
          {
            "name": "benchmarks/test_aoutput_as_completed.py::test_aoutput_as_completed_throughput",
            "value": 11.762756343874434,
            "unit": "iter/sec",
            "range": "stddev: 0.003409185086744259",
            "extra": "mean: 85.01408774999912 msec\nrounds: 12"
          },
          {
            "name": "benchmarks/test_lifecycle_events.py::test_lifecycle_events_throughput",
            "value": 23.63155047673991,
            "unit": "iter/sec",
            "range": "stddev: 0.001028727175101285",
            "extra": "mean: 42.316309333333045 msec\nrounds: 24"
          },
          {
            "name": "benchmarks/test_output_all.py::test_output_all_concurrency[1]",
            "value": 66.85850485518354,
            "unit": "iter/sec",
            "range": "stddev: 0.0001055441277636301",
            "extra": "mean: 14.956960257577013 msec\nrounds: 66"
          },
          {
            "name": "benchmarks/test_output_all.py::test_output_all_concurrency[10]",
            "value": 18.280179665263955,
            "unit": "iter/sec",
            "range": "stddev: 0.002992087618284424",
            "extra": "mean: 54.704057526316475 msec\nrounds: 19"
          },
          {
            "name": "benchmarks/test_output_all.py::test_output_all_concurrency[50]",
            "value": 3.5137145845960736,
            "unit": "iter/sec",
            "range": "stddev: 0.0015942652534326567",
            "extra": "mean: 284.5990975999996 msec\nrounds: 5"
          },
          {
            "name": "benchmarks/test_output_all.py::test_aoutput_all_concurrency[1]",
            "value": 65.52256768266966,
            "unit": "iter/sec",
            "range": "stddev: 0.00012987410512648291",
            "extra": "mean: 15.261917158727194 msec\nrounds: 63"
          },
          {
            "name": "benchmarks/test_output_all.py::test_aoutput_all_concurrency[10]",
            "value": 18.465279033666583,
            "unit": "iter/sec",
            "range": "stddev: 0.0010008154602035094",
            "extra": "mean: 54.15569394736807 msec\nrounds: 19"
          },
          {
            "name": "benchmarks/test_output_all.py::test_aoutput_all_concurrency[50]",
            "value": 3.489135520743763,
            "unit": "iter/sec",
            "range": "stddev: 0.0019184564621616475",
            "extra": "mean: 286.6039435999994 msec\nrounds: 5"
          },
          {
            "name": "benchmarks/test_process_group.py::test_process_group_start_exit",
            "value": 66.57379587467695,
            "unit": "iter/sec",
            "range": "stddev: 0.00013168533941611236",
            "extra": "mean: 15.020925078126357 msec\nrounds: 64"
          },
          {
            "name": "benchmarks/test_pty.py::test_pty_output_relay",
            "value": 47.300865757001965,
            "unit": "iter/sec",
            "range": "stddev: 0.0003363030217246344",
            "extra": "mean: 21.141262088886176 msec\nrounds: 45"
          },
          {
            "name": "benchmarks/test_spawn_capture.py::test_spawn_capture_processkit",
            "value": 66.54612488162162,
            "unit": "iter/sec",
            "range": "stddev: 0.0001195951600821186",
            "extra": "mean: 15.027171030302549 msec\nrounds: 66"
          },
          {
            "name": "benchmarks/test_spawn_capture.py::test_spawn_capture_subprocess",
            "value": 67.36191594141894,
            "unit": "iter/sec",
            "range": "stddev: 0.00011620686040129937",
            "extra": "mean: 14.845183454544946 msec\nrounds: 66"
          },
          {
            "name": "benchmarks/test_spawn_capture.py::test_spawn_capture_asyncio_subprocess",
            "value": 66.1696981150749,
            "unit": "iter/sec",
            "range": "stddev: 0.00013554549150291152",
            "extra": "mean: 15.112657734374313 msec\nrounds: 64"
          },
          {
            "name": "benchmarks/test_streaming_throughput.py::test_stdout_lines_throughput",
            "value": 3.3865191402119907,
            "unit": "iter/sec",
            "range": "stddev: 0.001356862501321739",
            "extra": "mean: 295.2884535999999 msec\nrounds: 5"
          },
          {
            "name": "benchmarks/test_supervisor.py::test_live_supervisor_session_restarts",
            "value": 8.464008144091371,
            "unit": "iter/sec",
            "range": "stddev: 0.00022679271025398832",
            "extra": "mean: 118.14733433333105 msec\nrounds: 9"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Anton Zhelezniakou",
            "username": "ZelAnton",
            "email": "github@zelanton.net"
          },
          "committer": {
            "name": "Anton Zhelezniakou",
            "username": "ZelAnton",
            "email": "github@zelanton.net"
          },
          "id": "7ff1bbc1d997c87a319d48005979b7cfa28f21e2",
          "message": "Fix CI after dependency updates",
          "timestamp": "2026-08-14T09:49:30Z",
          "url": "https://github.com/ZelAnton/processkit-py/commit/7ff1bbc1d997c87a319d48005979b7cfa28f21e2"
        },
        "date": 1787111949374,
        "tool": "pytest",
        "benches": [
          {
            "name": "benchmarks/test_aoutput_as_completed.py::test_aoutput_as_completed_throughput",
            "value": 11.632545484997982,
            "unit": "iter/sec",
            "range": "stddev: 0.001297699549347016",
            "extra": "mean: 85.9657072727254 msec\nrounds: 11"
          },
          {
            "name": "benchmarks/test_lifecycle_events.py::test_lifecycle_events_throughput",
            "value": 18.825895184491955,
            "unit": "iter/sec",
            "range": "stddev: 0.006040959651364672",
            "extra": "mean: 53.1183240000062 msec\nrounds: 17"
          },
          {
            "name": "benchmarks/test_output_all.py::test_output_all_concurrency[1]",
            "value": 61.64539632368784,
            "unit": "iter/sec",
            "range": "stddev: 0.0014574815576828338",
            "extra": "mean: 16.22181151613004 msec\nrounds: 62"
          },
          {
            "name": "benchmarks/test_output_all.py::test_output_all_concurrency[10]",
            "value": 17.585498785112996,
            "unit": "iter/sec",
            "range": "stddev: 0.0011874809961133419",
            "extra": "mean: 56.86503477777668 msec\nrounds: 18"
          },
          {
            "name": "benchmarks/test_output_all.py::test_output_all_concurrency[50]",
            "value": 3.368795591211985,
            "unit": "iter/sec",
            "range": "stddev: 0.002486438318144304",
            "extra": "mean: 296.8419937999954 msec\nrounds: 5"
          },
          {
            "name": "benchmarks/test_output_all.py::test_aoutput_all_concurrency[1]",
            "value": 65.24311961217155,
            "unit": "iter/sec",
            "range": "stddev: 0.0006153789738164454",
            "extra": "mean: 15.327286707692059 msec\nrounds: 65"
          },
          {
            "name": "benchmarks/test_output_all.py::test_aoutput_all_concurrency[10]",
            "value": 17.34946011530875,
            "unit": "iter/sec",
            "range": "stddev: 0.00104418006649125",
            "extra": "mean: 57.638681166661996 msec\nrounds: 18"
          },
          {
            "name": "benchmarks/test_output_all.py::test_aoutput_all_concurrency[50]",
            "value": 3.201196764080972,
            "unit": "iter/sec",
            "range": "stddev: 0.011057601710480354",
            "extra": "mean: 312.3831722000034 msec\nrounds: 5"
          },
          {
            "name": "benchmarks/test_process_group.py::test_process_group_start_exit",
            "value": 61.53748037068407,
            "unit": "iter/sec",
            "range": "stddev: 0.0008931459117800168",
            "extra": "mean: 16.25025909374722 msec\nrounds: 64"
          },
          {
            "name": "benchmarks/test_pty.py::test_pty_output_relay",
            "value": 42.659816714417346,
            "unit": "iter/sec",
            "range": "stddev: 0.0010616947113242011",
            "extra": "mean: 23.441263395349733 msec\nrounds: 43"
          },
          {
            "name": "benchmarks/test_spawn_capture.py::test_spawn_capture_processkit",
            "value": 64.02436859664468,
            "unit": "iter/sec",
            "range": "stddev: 0.0004797691413940199",
            "extra": "mean: 15.619052899998564 msec\nrounds: 60"
          },
          {
            "name": "benchmarks/test_spawn_capture.py::test_spawn_capture_subprocess",
            "value": 66.47530550607716,
            "unit": "iter/sec",
            "range": "stddev: 0.00046648412244682885",
            "extra": "mean: 15.04318020634866 msec\nrounds: 63"
          },
          {
            "name": "benchmarks/test_spawn_capture.py::test_spawn_capture_asyncio_subprocess",
            "value": 66.65584546046291,
            "unit": "iter/sec",
            "range": "stddev: 0.00030585981707586087",
            "extra": "mean: 15.002435166667455 msec\nrounds: 66"
          },
          {
            "name": "benchmarks/test_streaming_throughput.py::test_stdout_lines_throughput",
            "value": 2.3126567131639524,
            "unit": "iter/sec",
            "range": "stddev: 0.012107239620299949",
            "extra": "mean: 432.4031293999951 msec\nrounds: 5"
          },
          {
            "name": "benchmarks/test_supervisor.py::test_live_supervisor_session_restarts",
            "value": 8.461435932077316,
            "unit": "iter/sec",
            "range": "stddev: 0.0020621572102244154",
            "extra": "mean: 118.18325022222274 msec\nrounds: 9"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Anton Zhelezniakou",
            "username": "ZelAnton",
            "email": "github@zelanton.net"
          },
          "committer": {
            "name": "Anton Zhelezniakou",
            "username": "ZelAnton",
            "email": "github@zelanton.net"
          },
          "id": "7ff1bbc1d997c87a319d48005979b7cfa28f21e2",
          "message": "Fix CI after dependency updates",
          "timestamp": "2026-08-14T09:49:30Z",
          "url": "https://github.com/ZelAnton/processkit-py/commit/7ff1bbc1d997c87a319d48005979b7cfa28f21e2"
        },
        "date": 1787198309523,
        "tool": "pytest",
        "benches": [
          {
            "name": "benchmarks/test_aoutput_as_completed.py::test_aoutput_as_completed_throughput",
            "value": 12.084194644377149,
            "unit": "iter/sec",
            "range": "stddev: 0.0022576433810302453",
            "extra": "mean: 82.75272199999743 msec\nrounds: 12"
          },
          {
            "name": "benchmarks/test_lifecycle_events.py::test_lifecycle_events_throughput",
            "value": 19.097556186315195,
            "unit": "iter/sec",
            "range": "stddev: 0.004713703717869596",
            "extra": "mean: 52.36272066666695 msec\nrounds: 18"
          },
          {
            "name": "benchmarks/test_output_all.py::test_output_all_concurrency[1]",
            "value": 70.90474033222232,
            "unit": "iter/sec",
            "range": "stddev: 0.0001343000531045209",
            "extra": "mean: 14.103429408450353 msec\nrounds: 71"
          },
          {
            "name": "benchmarks/test_output_all.py::test_output_all_concurrency[10]",
            "value": 18.589830926861527,
            "unit": "iter/sec",
            "range": "stddev: 0.0008516265289199364",
            "extra": "mean: 53.79285072222157 msec\nrounds: 18"
          },
          {
            "name": "benchmarks/test_output_all.py::test_output_all_concurrency[50]",
            "value": 3.4430010040699752,
            "unit": "iter/sec",
            "range": "stddev: 0.0019833611034038062",
            "extra": "mean: 290.4442952000011 msec\nrounds: 5"
          },
          {
            "name": "benchmarks/test_output_all.py::test_aoutput_all_concurrency[1]",
            "value": 69.3991886638164,
            "unit": "iter/sec",
            "range": "stddev: 0.00015493995598605775",
            "extra": "mean: 14.409390358210105 msec\nrounds: 67"
          },
          {
            "name": "benchmarks/test_output_all.py::test_aoutput_all_concurrency[10]",
            "value": 18.08264201957419,
            "unit": "iter/sec",
            "range": "stddev: 0.0015244613182609588",
            "extra": "mean: 55.301653315788414 msec\nrounds: 19"
          },
          {
            "name": "benchmarks/test_output_all.py::test_aoutput_all_concurrency[50]",
            "value": 3.4669012991505483,
            "unit": "iter/sec",
            "range": "stddev: 0.0027677076795160553",
            "extra": "mean: 288.44201599999906 msec\nrounds: 5"
          },
          {
            "name": "benchmarks/test_process_group.py::test_process_group_start_exit",
            "value": 70.92183824671014,
            "unit": "iter/sec",
            "range": "stddev: 0.00017165666236605573",
            "extra": "mean: 14.100029338232604 msec\nrounds: 68"
          },
          {
            "name": "benchmarks/test_pty.py::test_pty_output_relay",
            "value": 50.3639618329113,
            "unit": "iter/sec",
            "range": "stddev: 0.00040799570708528857",
            "extra": "mean: 19.85546735416932 msec\nrounds: 48"
          },
          {
            "name": "benchmarks/test_spawn_capture.py::test_spawn_capture_processkit",
            "value": 70.58183505606678,
            "unit": "iter/sec",
            "range": "stddev: 0.0001112650234483274",
            "extra": "mean: 14.167951275362116 msec\nrounds: 69"
          },
          {
            "name": "benchmarks/test_spawn_capture.py::test_spawn_capture_subprocess",
            "value": 70.97767007011366,
            "unit": "iter/sec",
            "range": "stddev: 0.00015131064973589135",
            "extra": "mean: 14.088938098590345 msec\nrounds: 71"
          },
          {
            "name": "benchmarks/test_spawn_capture.py::test_spawn_capture_asyncio_subprocess",
            "value": 70.05285269454417,
            "unit": "iter/sec",
            "range": "stddev: 0.00009695484117495808",
            "extra": "mean: 14.274936159421836 msec\nrounds: 69"
          },
          {
            "name": "benchmarks/test_streaming_throughput.py::test_stdout_lines_throughput",
            "value": 2.733902092392653,
            "unit": "iter/sec",
            "range": "stddev: 0.03328278342197614",
            "extra": "mean: 365.77754660000323 msec\nrounds: 5"
          },
          {
            "name": "benchmarks/test_supervisor.py::test_live_supervisor_session_restarts",
            "value": 8.92190425238335,
            "unit": "iter/sec",
            "range": "stddev: 0.000761754874706948",
            "extra": "mean: 112.08369555556095 msec\nrounds: 9"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Test",
            "username": "TESTPERSONAL",
            "email": "test@test.com"
          },
          "committer": {
            "name": "Test",
            "username": "TESTPERSONAL",
            "email": "test@test.com"
          },
          "id": "6039e76e2a543334827bf51ea32ecd3db1298e97",
          "message": "Reject malformed HTTP status codes in wait_for_http",
          "timestamp": "2026-08-20T17:50:47Z",
          "url": "https://github.com/ZelAnton/processkit-py/commit/6039e76e2a543334827bf51ea32ecd3db1298e97"
        },
        "date": 1787285183344,
        "tool": "pytest",
        "benches": [
          {
            "name": "benchmarks/test_aoutput_as_completed.py::test_aoutput_as_completed_throughput",
            "value": 11.650601547014276,
            "unit": "iter/sec",
            "range": "stddev: 0.0028447282770225715",
            "extra": "mean: 85.83247791666793 msec\nrounds: 12"
          },
          {
            "name": "benchmarks/test_lifecycle_events.py::test_lifecycle_events_throughput",
            "value": 19.155255570537857,
            "unit": "iter/sec",
            "range": "stddev: 0.005887652109587229",
            "extra": "mean: 52.20499388888714 msec\nrounds: 18"
          },
          {
            "name": "benchmarks/test_output_all.py::test_output_all_concurrency[1]",
            "value": 69.31592526151188,
            "unit": "iter/sec",
            "range": "stddev: 0.00016857397808424938",
            "extra": "mean: 14.426699149253894 msec\nrounds: 67"
          },
          {
            "name": "benchmarks/test_output_all.py::test_output_all_concurrency[10]",
            "value": 17.9598088384031,
            "unit": "iter/sec",
            "range": "stddev: 0.0011677378481321585",
            "extra": "mean: 55.67987994737005 msec\nrounds: 19"
          },
          {
            "name": "benchmarks/test_output_all.py::test_output_all_concurrency[50]",
            "value": 3.412043860123294,
            "unit": "iter/sec",
            "range": "stddev: 0.001725117133535039",
            "extra": "mean: 293.079468199997 msec\nrounds: 5"
          },
          {
            "name": "benchmarks/test_output_all.py::test_aoutput_all_concurrency[1]",
            "value": 67.59181433183278,
            "unit": "iter/sec",
            "range": "stddev: 0.00024886283704655124",
            "extra": "mean: 14.794690893939265 msec\nrounds: 66"
          },
          {
            "name": "benchmarks/test_output_all.py::test_aoutput_all_concurrency[10]",
            "value": 17.89228765892352,
            "unit": "iter/sec",
            "range": "stddev: 0.0011416951892133642",
            "extra": "mean: 55.8900023888932 msec\nrounds: 18"
          },
          {
            "name": "benchmarks/test_output_all.py::test_aoutput_all_concurrency[50]",
            "value": 3.3952397284485722,
            "unit": "iter/sec",
            "range": "stddev: 0.003281405103987999",
            "extra": "mean: 294.53001260000633 msec\nrounds: 5"
          },
          {
            "name": "benchmarks/test_process_group.py::test_process_group_start_exit",
            "value": 68.9201753849358,
            "unit": "iter/sec",
            "range": "stddev: 0.00019177614394829513",
            "extra": "mean: 14.509539397059841 msec\nrounds: 68"
          },
          {
            "name": "benchmarks/test_pty.py::test_pty_output_relay",
            "value": 48.48449014677372,
            "unit": "iter/sec",
            "range": "stddev: 0.00042763370030201626",
            "extra": "mean: 20.625152434784184 msec\nrounds: 46"
          },
          {
            "name": "benchmarks/test_spawn_capture.py::test_spawn_capture_processkit",
            "value": 68.42874819417631,
            "unit": "iter/sec",
            "range": "stddev: 0.00026480452879846134",
            "extra": "mean: 14.61374095522481 msec\nrounds: 67"
          },
          {
            "name": "benchmarks/test_spawn_capture.py::test_spawn_capture_subprocess",
            "value": 69.7162034116116,
            "unit": "iter/sec",
            "range": "stddev: 0.00020317864928097337",
            "extra": "mean: 14.343867724636373 msec\nrounds: 69"
          },
          {
            "name": "benchmarks/test_spawn_capture.py::test_spawn_capture_asyncio_subprocess",
            "value": 68.74180390039238,
            "unit": "iter/sec",
            "range": "stddev: 0.00017961588645259863",
            "extra": "mean: 14.547188803031862 msec\nrounds: 66"
          },
          {
            "name": "benchmarks/test_streaming_throughput.py::test_stdout_lines_throughput",
            "value": 2.4302949486149745,
            "unit": "iter/sec",
            "range": "stddev: 0.025791978812662843",
            "extra": "mean: 411.4726899999937 msec\nrounds: 5"
          },
          {
            "name": "benchmarks/test_supervisor.py::test_live_supervisor_session_restarts",
            "value": 8.771024066723323,
            "unit": "iter/sec",
            "range": "stddev: 0.0012077588111898377",
            "extra": "mean: 114.01177244444385 msec\nrounds: 9"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Test",
            "username": "TESTPERSONAL",
            "email": "test@test.com"
          },
          "committer": {
            "name": "Test",
            "username": "TESTPERSONAL",
            "email": "test@test.com"
          },
          "id": "6039e76e2a543334827bf51ea32ecd3db1298e97",
          "message": "Reject malformed HTTP status codes in wait_for_http",
          "timestamp": "2026-08-20T17:50:47Z",
          "url": "https://github.com/ZelAnton/processkit-py/commit/6039e76e2a543334827bf51ea32ecd3db1298e97"
        },
        "date": 1787370979572,
        "tool": "pytest",
        "benches": [
          {
            "name": "benchmarks/test_aoutput_as_completed.py::test_aoutput_as_completed_throughput",
            "value": 18.7022353641089,
            "unit": "iter/sec",
            "range": "stddev: 0.002003014722236917",
            "extra": "mean: 53.46954417647212 msec\nrounds: 17"
          },
          {
            "name": "benchmarks/test_lifecycle_events.py::test_lifecycle_events_throughput",
            "value": 38.49067272332371,
            "unit": "iter/sec",
            "range": "stddev: 0.004003345888701805",
            "extra": "mean: 25.980320146341388 msec\nrounds: 41"
          },
          {
            "name": "benchmarks/test_output_all.py::test_output_all_concurrency[1]",
            "value": 105.31747039421992,
            "unit": "iter/sec",
            "range": "stddev: 0.00022842797365822296",
            "extra": "mean: 9.495100824742961 msec\nrounds: 97"
          },
          {
            "name": "benchmarks/test_output_all.py::test_output_all_concurrency[10]",
            "value": 28.419880102115123,
            "unit": "iter/sec",
            "range": "stddev: 0.0012793498760690857",
            "extra": "mean: 35.186636833333296 msec\nrounds: 30"
          },
          {
            "name": "benchmarks/test_output_all.py::test_output_all_concurrency[50]",
            "value": 5.205108231103797,
            "unit": "iter/sec",
            "range": "stddev: 0.003747761167107392",
            "extra": "mean: 192.11896383333027 msec\nrounds: 6"
          },
          {
            "name": "benchmarks/test_output_all.py::test_aoutput_all_concurrency[1]",
            "value": 102.33974573821851,
            "unit": "iter/sec",
            "range": "stddev: 0.0003251186308848455",
            "extra": "mean: 9.77137467741971 msec\nrounds: 93"
          },
          {
            "name": "benchmarks/test_output_all.py::test_aoutput_all_concurrency[10]",
            "value": 28.07858581927462,
            "unit": "iter/sec",
            "range": "stddev: 0.0012447447156082295",
            "extra": "mean: 35.61432924138036 msec\nrounds: 29"
          },
          {
            "name": "benchmarks/test_output_all.py::test_aoutput_all_concurrency[50]",
            "value": 5.222802995690893,
            "unit": "iter/sec",
            "range": "stddev: 0.0037569397517794286",
            "extra": "mean: 191.46806816666384 msec\nrounds: 6"
          },
          {
            "name": "benchmarks/test_process_group.py::test_process_group_start_exit",
            "value": 105.47523155859817,
            "unit": "iter/sec",
            "range": "stddev: 0.0002036629811731285",
            "extra": "mean: 9.480898834950048 msec\nrounds: 103"
          },
          {
            "name": "benchmarks/test_pty.py::test_pty_output_relay",
            "value": 73.29289305924149,
            "unit": "iter/sec",
            "range": "stddev: 0.0002614696965474958",
            "extra": "mean: 13.643887671233223 msec\nrounds: 73"
          },
          {
            "name": "benchmarks/test_spawn_capture.py::test_spawn_capture_processkit",
            "value": 105.50457018458063,
            "unit": "iter/sec",
            "range": "stddev: 0.00019537103260291167",
            "extra": "mean: 9.47826239423085 msec\nrounds: 104"
          },
          {
            "name": "benchmarks/test_spawn_capture.py::test_spawn_capture_subprocess",
            "value": 107.33303617296397,
            "unit": "iter/sec",
            "range": "stddev: 0.0002401446626290695",
            "extra": "mean: 9.316795980582622 msec\nrounds: 103"
          },
          {
            "name": "benchmarks/test_spawn_capture.py::test_spawn_capture_asyncio_subprocess",
            "value": 106.37302794155958,
            "unit": "iter/sec",
            "range": "stddev: 0.00021352147996685816",
            "extra": "mean: 9.400879333334306 msec\nrounds: 102"
          },
          {
            "name": "benchmarks/test_streaming_throughput.py::test_stdout_lines_throughput",
            "value": 6.172688939375051,
            "unit": "iter/sec",
            "range": "stddev: 0.0021806343651572134",
            "extra": "mean: 162.0039515714272 msec\nrounds: 7"
          },
          {
            "name": "benchmarks/test_supervisor.py::test_live_supervisor_session_restarts",
            "value": 12.847771597945757,
            "unit": "iter/sec",
            "range": "stddev: 0.0013868457643612003",
            "extra": "mean: 77.83450946153891 msec\nrounds: 13"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Test",
            "username": "TESTPERSONAL",
            "email": "test@test.com"
          },
          "committer": {
            "name": "Test",
            "username": "TESTPERSONAL",
            "email": "test@test.com"
          },
          "id": "6039e76e2a543334827bf51ea32ecd3db1298e97",
          "message": "Reject malformed HTTP status codes in wait_for_http",
          "timestamp": "2026-08-20T17:50:47Z",
          "url": "https://github.com/ZelAnton/processkit-py/commit/6039e76e2a543334827bf51ea32ecd3db1298e97"
        },
        "date": 1787457637103,
        "tool": "pytest",
        "benches": [
          {
            "name": "benchmarks/test_aoutput_as_completed.py::test_aoutput_as_completed_throughput",
            "value": 11.715562314480364,
            "unit": "iter/sec",
            "range": "stddev: 0.003620667729712438",
            "extra": "mean: 85.356551666667 msec\nrounds: 12"
          },
          {
            "name": "benchmarks/test_lifecycle_events.py::test_lifecycle_events_throughput",
            "value": 23.529420738181635,
            "unit": "iter/sec",
            "range": "stddev: 0.0011080383071709217",
            "extra": "mean: 42.499983791665606 msec\nrounds: 24"
          },
          {
            "name": "benchmarks/test_output_all.py::test_output_all_concurrency[1]",
            "value": 65.21242588073997,
            "unit": "iter/sec",
            "range": "stddev: 0.0004205783104698357",
            "extra": "mean: 15.334500848485424 msec\nrounds: 66"
          },
          {
            "name": "benchmarks/test_output_all.py::test_output_all_concurrency[10]",
            "value": 18.232862064965396,
            "unit": "iter/sec",
            "range": "stddev: 0.0016571906454234148",
            "extra": "mean: 54.84602452631443 msec\nrounds: 19"
          },
          {
            "name": "benchmarks/test_output_all.py::test_output_all_concurrency[50]",
            "value": 3.467212504661079,
            "unit": "iter/sec",
            "range": "stddev: 0.001470468253464599",
            "extra": "mean: 288.4161264000028 msec\nrounds: 5"
          },
          {
            "name": "benchmarks/test_output_all.py::test_aoutput_all_concurrency[1]",
            "value": 65.25873275588462,
            "unit": "iter/sec",
            "range": "stddev: 0.00025929801003680855",
            "extra": "mean: 15.323619656249399 msec\nrounds: 64"
          },
          {
            "name": "benchmarks/test_output_all.py::test_aoutput_all_concurrency[10]",
            "value": 17.811801894255126,
            "unit": "iter/sec",
            "range": "stddev: 0.002163161879243628",
            "extra": "mean: 56.142551210528104 msec\nrounds: 19"
          },
          {
            "name": "benchmarks/test_output_all.py::test_aoutput_all_concurrency[50]",
            "value": 3.4626423484563698,
            "unit": "iter/sec",
            "range": "stddev: 0.0013432437463529125",
            "extra": "mean: 288.79679140001144 msec\nrounds: 5"
          },
          {
            "name": "benchmarks/test_process_group.py::test_process_group_start_exit",
            "value": 66.01257136807834,
            "unit": "iter/sec",
            "range": "stddev: 0.0004281877076173082",
            "extra": "mean: 15.14862971212131 msec\nrounds: 66"
          },
          {
            "name": "benchmarks/test_pty.py::test_pty_output_relay",
            "value": 45.58067408590555,
            "unit": "iter/sec",
            "range": "stddev: 0.0006307497634276162",
            "extra": "mean: 21.939122666665867 msec\nrounds: 48"
          },
          {
            "name": "benchmarks/test_spawn_capture.py::test_spawn_capture_processkit",
            "value": 62.46913564996385,
            "unit": "iter/sec",
            "range": "stddev: 0.0005168925605344675",
            "extra": "mean: 16.007905177419865 msec\nrounds: 62"
          },
          {
            "name": "benchmarks/test_spawn_capture.py::test_spawn_capture_subprocess",
            "value": 67.1238813233207,
            "unit": "iter/sec",
            "range": "stddev: 0.0001917434857732831",
            "extra": "mean: 14.897827424240026 msec\nrounds: 66"
          },
          {
            "name": "benchmarks/test_spawn_capture.py::test_spawn_capture_asyncio_subprocess",
            "value": 66.45370317631722,
            "unit": "iter/sec",
            "range": "stddev: 0.00023223601759066932",
            "extra": "mean: 15.04807034375144 msec\nrounds: 64"
          },
          {
            "name": "benchmarks/test_streaming_throughput.py::test_stdout_lines_throughput",
            "value": 3.4014003868798386,
            "unit": "iter/sec",
            "range": "stddev: 0.001806182449659003",
            "extra": "mean: 293.9965561999941 msec\nrounds: 5"
          },
          {
            "name": "benchmarks/test_supervisor.py::test_live_supervisor_session_restarts",
            "value": 8.326904508156735,
            "unit": "iter/sec",
            "range": "stddev: 0.0023997805051892258",
            "extra": "mean: 120.09264655556409 msec\nrounds: 9"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Test",
            "username": "TESTPERSONAL",
            "email": "test@test.com"
          },
          "committer": {
            "name": "Test",
            "username": "TESTPERSONAL",
            "email": "test@test.com"
          },
          "id": "6039e76e2a543334827bf51ea32ecd3db1298e97",
          "message": "Reject malformed HTTP status codes in wait_for_http",
          "timestamp": "2026-08-20T17:50:47Z",
          "url": "https://github.com/ZelAnton/processkit-py/commit/6039e76e2a543334827bf51ea32ecd3db1298e97"
        },
        "date": 1787544300436,
        "tool": "pytest",
        "benches": [
          {
            "name": "benchmarks/test_aoutput_as_completed.py::test_aoutput_as_completed_throughput",
            "value": 10.957466064296385,
            "unit": "iter/sec",
            "range": "stddev: 0.0020898551043006244",
            "extra": "mean: 91.26197554545777 msec\nrounds: 11"
          },
          {
            "name": "benchmarks/test_lifecycle_events.py::test_lifecycle_events_throughput",
            "value": 17.65235372949248,
            "unit": "iter/sec",
            "range": "stddev: 0.003565175270172579",
            "extra": "mean: 56.64966923528508 msec\nrounds: 17"
          },
          {
            "name": "benchmarks/test_output_all.py::test_output_all_concurrency[1]",
            "value": 62.265781648210066,
            "unit": "iter/sec",
            "range": "stddev: 0.00018451026825130188",
            "extra": "mean: 16.060185442620984 msec\nrounds: 61"
          },
          {
            "name": "benchmarks/test_output_all.py::test_output_all_concurrency[10]",
            "value": 16.659958599671143,
            "unit": "iter/sec",
            "range": "stddev: 0.0024436131320574495",
            "extra": "mean: 60.024158764700616 msec\nrounds: 17"
          },
          {
            "name": "benchmarks/test_output_all.py::test_output_all_concurrency[50]",
            "value": 3.2484796998056606,
            "unit": "iter/sec",
            "range": "stddev: 0.0009314757130459044",
            "extra": "mean: 307.83630880002875 msec\nrounds: 5"
          },
          {
            "name": "benchmarks/test_output_all.py::test_aoutput_all_concurrency[1]",
            "value": 60.24202044966528,
            "unit": "iter/sec",
            "range": "stddev: 0.00021540013545848078",
            "extra": "mean: 16.599708849996848 msec\nrounds: 60"
          },
          {
            "name": "benchmarks/test_output_all.py::test_aoutput_all_concurrency[10]",
            "value": 16.51847940412745,
            "unit": "iter/sec",
            "range": "stddev: 0.0011289710199772337",
            "extra": "mean: 60.538259941174196 msec\nrounds: 17"
          },
          {
            "name": "benchmarks/test_output_all.py::test_aoutput_all_concurrency[50]",
            "value": 3.2651890191771464,
            "unit": "iter/sec",
            "range": "stddev: 0.0006371988254827253",
            "extra": "mean: 306.26098339997725 msec\nrounds: 5"
          },
          {
            "name": "benchmarks/test_process_group.py::test_process_group_start_exit",
            "value": 61.731679796769875,
            "unit": "iter/sec",
            "range": "stddev: 0.0003279286031936348",
            "extra": "mean: 16.199138000005068 msec\nrounds: 62"
          },
          {
            "name": "benchmarks/test_pty.py::test_pty_output_relay",
            "value": 43.59299716425999,
            "unit": "iter/sec",
            "range": "stddev: 0.0004429138493939255",
            "extra": "mean: 22.93946425000244 msec\nrounds: 44"
          },
          {
            "name": "benchmarks/test_spawn_capture.py::test_spawn_capture_processkit",
            "value": 61.58856860819074,
            "unit": "iter/sec",
            "range": "stddev: 0.00026777486089254055",
            "extra": "mean: 16.23677936666657 msec\nrounds: 60"
          },
          {
            "name": "benchmarks/test_spawn_capture.py::test_spawn_capture_subprocess",
            "value": 62.87524558567253,
            "unit": "iter/sec",
            "range": "stddev: 0.00013811258757262865",
            "extra": "mean: 15.90451044262595 msec\nrounds: 61"
          },
          {
            "name": "benchmarks/test_spawn_capture.py::test_spawn_capture_asyncio_subprocess",
            "value": 61.26262108909549,
            "unit": "iter/sec",
            "range": "stddev: 0.00019308460547347637",
            "extra": "mean: 16.32316708332932 msec\nrounds: 60"
          },
          {
            "name": "benchmarks/test_streaming_throughput.py::test_stdout_lines_throughput",
            "value": 2.550082426696738,
            "unit": "iter/sec",
            "range": "stddev: 0.02225289208339708",
            "extra": "mean: 392.14418700000806 msec\nrounds: 5"
          },
          {
            "name": "benchmarks/test_supervisor.py::test_live_supervisor_session_restarts",
            "value": 7.912655025985491,
            "unit": "iter/sec",
            "range": "stddev: 0.0005520260738160375",
            "extra": "mean: 126.37983037500788 msec\nrounds: 8"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Zhelezniakou Anton",
            "username": "ZelAnton",
            "email": "github@zelanton.net"
          },
          "committer": {
            "name": "Zhelezniakou Anton",
            "username": "ZelAnton",
            "email": "github@zelanton.net"
          },
          "id": "e553183f19a1b4364aa9a763871fd4fa260edd67",
          "message": "Merge canary contract refresh",
          "timestamp": "2026-08-24T15:31:04Z",
          "url": "https://github.com/ZelAnton/processkit-py/commit/e553183f19a1b4364aa9a763871fd4fa260edd67"
        },
        "date": 1787630373711,
        "tool": "pytest",
        "benches": [
          {
            "name": "benchmarks/test_aoutput_as_completed.py::test_aoutput_as_completed_throughput",
            "value": 14.557367992927968,
            "unit": "iter/sec",
            "range": "stddev: 0.0014413025310293943",
            "extra": "mean: 68.69373642857722 msec\nrounds: 14"
          },
          {
            "name": "benchmarks/test_lifecycle_events.py::test_lifecycle_events_throughput",
            "value": 28.342878256680596,
            "unit": "iter/sec",
            "range": "stddev: 0.0020876653588552813",
            "extra": "mean: 35.28223178125156 msec\nrounds: 32"
          },
          {
            "name": "benchmarks/test_output_all.py::test_output_all_concurrency[1]",
            "value": 85.42000979230649,
            "unit": "iter/sec",
            "range": "stddev: 0.0002753262442553314",
            "extra": "mean: 11.70685887804788 msec\nrounds: 82"
          },
          {
            "name": "benchmarks/test_output_all.py::test_output_all_concurrency[10]",
            "value": 22.372657530767434,
            "unit": "iter/sec",
            "range": "stddev: 0.0008563614121162628",
            "extra": "mean: 44.697416863632554 msec\nrounds: 22"
          },
          {
            "name": "benchmarks/test_output_all.py::test_output_all_concurrency[50]",
            "value": 4.503943357795744,
            "unit": "iter/sec",
            "range": "stddev: 0.0014792500969188316",
            "extra": "mean: 222.0276590000026 msec\nrounds: 5"
          },
          {
            "name": "benchmarks/test_output_all.py::test_aoutput_all_concurrency[1]",
            "value": 81.57639851630019,
            "unit": "iter/sec",
            "range": "stddev: 0.00032676064739507195",
            "extra": "mean: 12.258447518986573 msec\nrounds: 79"
          },
          {
            "name": "benchmarks/test_output_all.py::test_aoutput_all_concurrency[10]",
            "value": 22.316371907075084,
            "unit": "iter/sec",
            "range": "stddev: 0.0012275010515054219",
            "extra": "mean: 44.81015122726846 msec\nrounds: 22"
          },
          {
            "name": "benchmarks/test_output_all.py::test_aoutput_all_concurrency[50]",
            "value": 4.4785557685205015,
            "unit": "iter/sec",
            "range": "stddev: 0.0018711241881381793",
            "extra": "mean: 223.2862672000067 msec\nrounds: 5"
          },
          {
            "name": "benchmarks/test_process_group.py::test_process_group_start_exit",
            "value": 86.42304489750886,
            "unit": "iter/sec",
            "range": "stddev: 0.00015054838997284505",
            "extra": "mean: 11.570987821430311 msec\nrounds: 84"
          },
          {
            "name": "benchmarks/test_pty.py::test_pty_output_relay",
            "value": 61.262126186310816,
            "unit": "iter/sec",
            "range": "stddev: 0.0005515514209523235",
            "extra": "mean: 16.32329894915486 msec\nrounds: 59"
          },
          {
            "name": "benchmarks/test_spawn_capture.py::test_spawn_capture_processkit",
            "value": 85.09571720178722,
            "unit": "iter/sec",
            "range": "stddev: 0.0003176434014647351",
            "extra": "mean: 11.751472728394814 msec\nrounds: 81"
          },
          {
            "name": "benchmarks/test_spawn_capture.py::test_spawn_capture_subprocess",
            "value": 86.91147488019169,
            "unit": "iter/sec",
            "range": "stddev: 0.00017446185702035995",
            "extra": "mean: 11.505960534883451 msec\nrounds: 86"
          },
          {
            "name": "benchmarks/test_spawn_capture.py::test_spawn_capture_asyncio_subprocess",
            "value": 85.38917038907111,
            "unit": "iter/sec",
            "range": "stddev: 0.00019504876231670964",
            "extra": "mean: 11.711086961538033 msec\nrounds: 78"
          },
          {
            "name": "benchmarks/test_streaming_throughput.py::test_stdout_lines_throughput",
            "value": 3.9085175050557988,
            "unit": "iter/sec",
            "range": "stddev: 0.008687576350558484",
            "extra": "mean: 255.85148300000355 msec\nrounds: 5"
          },
          {
            "name": "benchmarks/test_supervisor.py::test_live_supervisor_session_restarts",
            "value": 10.423554622631144,
            "unit": "iter/sec",
            "range": "stddev: 0.0014597029974134168",
            "extra": "mean: 95.93656254545314 msec\nrounds: 11"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Zhelezniakou Anton",
            "username": "ZelAnton",
            "email": "github@zelanton.net"
          },
          "committer": {
            "name": "Zhelezniakou Anton",
            "username": "ZelAnton",
            "email": "github@zelanton.net"
          },
          "id": "ac0465bec89341b9015be5f7d4b3b2274d1eb1e8",
          "message": "Close the partial PyPI retry race",
          "timestamp": "2026-08-25T00:13:25Z",
          "url": "https://github.com/ZelAnton/processkit-py/commit/ac0465bec89341b9015be5f7d4b3b2274d1eb1e8"
        },
        "date": 1787716996488,
        "tool": "pytest",
        "benches": [
          {
            "name": "benchmarks/test_aoutput_as_completed.py::test_aoutput_as_completed_throughput",
            "value": 11.452580392028402,
            "unit": "iter/sec",
            "range": "stddev: 0.0027094239684783924",
            "extra": "mean: 87.31656672727244 msec\nrounds: 11"
          },
          {
            "name": "benchmarks/test_lifecycle_events.py::test_lifecycle_events_throughput",
            "value": 18.87556553134376,
            "unit": "iter/sec",
            "range": "stddev: 0.005438375798619404",
            "extra": "mean: 52.978545111109554 msec\nrounds: 18"
          },
          {
            "name": "benchmarks/test_output_all.py::test_output_all_concurrency[1]",
            "value": 67.64351881572352,
            "unit": "iter/sec",
            "range": "stddev: 0.0003332841251197361",
            "extra": "mean: 14.783382318182316 msec\nrounds: 66"
          },
          {
            "name": "benchmarks/test_output_all.py::test_output_all_concurrency[10]",
            "value": 17.455484433327335,
            "unit": "iter/sec",
            "range": "stddev: 0.004066025498461288",
            "extra": "mean: 57.288584789473056 msec\nrounds: 19"
          },
          {
            "name": "benchmarks/test_output_all.py::test_output_all_concurrency[50]",
            "value": 3.4014590338111286,
            "unit": "iter/sec",
            "range": "stddev: 0.0033689393291021787",
            "extra": "mean: 293.99148719999744 msec\nrounds: 5"
          },
          {
            "name": "benchmarks/test_output_all.py::test_aoutput_all_concurrency[1]",
            "value": 62.28390824066028,
            "unit": "iter/sec",
            "range": "stddev: 0.0004106499135261482",
            "extra": "mean: 16.05551141935532 msec\nrounds: 62"
          },
          {
            "name": "benchmarks/test_output_all.py::test_aoutput_all_concurrency[10]",
            "value": 17.268568009043427,
            "unit": "iter/sec",
            "range": "stddev: 0.0017686004445921356",
            "extra": "mean: 57.90868122222451 msec\nrounds: 18"
          },
          {
            "name": "benchmarks/test_output_all.py::test_aoutput_all_concurrency[50]",
            "value": 3.395145852145288,
            "unit": "iter/sec",
            "range": "stddev: 0.0009615379599368451",
            "extra": "mean: 294.53815640000585 msec\nrounds: 5"
          },
          {
            "name": "benchmarks/test_process_group.py::test_process_group_start_exit",
            "value": 64.72073944284725,
            "unit": "iter/sec",
            "range": "stddev: 0.0002791929758160205",
            "extra": "mean: 15.450997757574559 msec\nrounds: 66"
          },
          {
            "name": "benchmarks/test_pty.py::test_pty_output_relay",
            "value": 45.83118884957123,
            "unit": "iter/sec",
            "range": "stddev: 0.0005106633780770041",
            "extra": "mean: 21.819202711110897 msec\nrounds: 45"
          },
          {
            "name": "benchmarks/test_spawn_capture.py::test_spawn_capture_processkit",
            "value": 65.91362066151433,
            "unit": "iter/sec",
            "range": "stddev: 0.00024630125410341917",
            "extra": "mean: 15.17137110606155 msec\nrounds: 66"
          },
          {
            "name": "benchmarks/test_spawn_capture.py::test_spawn_capture_subprocess",
            "value": 68.39383922472132,
            "unit": "iter/sec",
            "range": "stddev: 0.000211124355264692",
            "extra": "mean: 14.621199969697631 msec\nrounds: 66"
          },
          {
            "name": "benchmarks/test_spawn_capture.py::test_spawn_capture_asyncio_subprocess",
            "value": 66.1241401382029,
            "unit": "iter/sec",
            "range": "stddev: 0.0003002860946687642",
            "extra": "mean: 15.123070000002237 msec\nrounds: 64"
          },
          {
            "name": "benchmarks/test_streaming_throughput.py::test_stdout_lines_throughput",
            "value": 2.6989615408101746,
            "unit": "iter/sec",
            "range": "stddev: 0.023679108869433255",
            "extra": "mean: 370.51287499999717 msec\nrounds: 5"
          },
          {
            "name": "benchmarks/test_supervisor.py::test_live_supervisor_session_restarts",
            "value": 7.985451465683871,
            "unit": "iter/sec",
            "range": "stddev: 0.0010680653627934318",
            "extra": "mean: 125.22773499999731 msec\nrounds: 9"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "dependabot[bot]",
            "username": "dependabot[bot]",
            "email": "49699333+dependabot[bot]@users.noreply.github.com"
          },
          "committer": {
            "name": "Zhelezniakou Anton",
            "username": "ZelAnton",
            "email": "github@zelanton.net"
          },
          "id": "c46f37c0bd3a57014a84e26f7a9671b8a9c448d5",
          "message": "Update: Bump the python-dependencies group with 3 updates\n\nBumps the python-dependencies group with 3 updates: [ruff](https://github.com/astral-sh/ruff), [hypothesis](https://github.com/HypothesisWorks/hypothesis) and griffelib.\n\n\nUpdates `ruff` from 0.16.3 to 0.16.4\n- [Release notes](https://github.com/astral-sh/ruff/releases)\n- [Changelog](https://github.com/astral-sh/ruff/blob/main/CHANGELOG.md)\n- [Commits](https://github.com/astral-sh/ruff/compare/0.16.3...0.16.4)\n\nUpdates `hypothesis` from 6.165.9 to 6.165.10\n- [Release notes](https://github.com/HypothesisWorks/hypothesis/releases)\n- [Commits](https://github.com/HypothesisWorks/hypothesis/compare/v6.165.9...v6.165.10)\n\nUpdates `griffelib` from 2.1.0 to 2.2.0\n\n---\nupdated-dependencies:\n- dependency-name: ruff\n  dependency-version: 0.16.4\n  dependency-type: direct:development\n  update-type: version-update:semver-patch\n  dependency-group: python-dependencies\n- dependency-name: hypothesis\n  dependency-version: 6.165.10\n  dependency-type: direct:development\n  update-type: version-update:semver-patch\n  dependency-group: python-dependencies\n- dependency-name: griffelib\n  dependency-version: 2.2.0\n  dependency-type: direct:development\n  update-type: version-update:semver-minor\n  dependency-group: python-dependencies\n...\n\nSigned-off-by: dependabot[bot] <support@github.com>",
          "timestamp": "2026-08-26T05:35:33Z",
          "url": "https://github.com/ZelAnton/processkit-py/commit/c46f37c0bd3a57014a84e26f7a9671b8a9c448d5"
        },
        "date": 1787839850332,
        "tool": "pytest",
        "benches": [
          {
            "name": "benchmarks/test_aoutput_as_completed.py::test_aoutput_as_completed_throughput",
            "value": 9.990750853500144,
            "unit": "iter/sec",
            "range": "stddev: 0.013506288154276508",
            "extra": "mean: 100.0925770909062 msec\nrounds: 11"
          },
          {
            "name": "benchmarks/test_lifecycle_events.py::test_lifecycle_events_throughput",
            "value": 22.88331936599805,
            "unit": "iter/sec",
            "range": "stddev: 0.0015757325701747779",
            "extra": "mean: 43.69995383999594 msec\nrounds: 25"
          },
          {
            "name": "benchmarks/test_output_all.py::test_output_all_concurrency[1]",
            "value": 60.07491243097471,
            "unit": "iter/sec",
            "range": "stddev: 0.0007831018418182901",
            "extra": "mean: 16.64588360655518 msec\nrounds: 61"
          },
          {
            "name": "benchmarks/test_output_all.py::test_output_all_concurrency[10]",
            "value": 16.74768545041448,
            "unit": "iter/sec",
            "range": "stddev: 0.001944965260834164",
            "extra": "mean: 59.70974335293905 msec\nrounds: 17"
          },
          {
            "name": "benchmarks/test_output_all.py::test_output_all_concurrency[50]",
            "value": 3.2900983223643796,
            "unit": "iter/sec",
            "range": "stddev: 0.0033960246631062237",
            "extra": "mean: 303.9422843999887 msec\nrounds: 5"
          },
          {
            "name": "benchmarks/test_output_all.py::test_aoutput_all_concurrency[1]",
            "value": 60.53046442925466,
            "unit": "iter/sec",
            "range": "stddev: 0.0004890190025570088",
            "extra": "mean: 16.520606762711292 msec\nrounds: 59"
          },
          {
            "name": "benchmarks/test_output_all.py::test_aoutput_all_concurrency[10]",
            "value": 16.779000365137225,
            "unit": "iter/sec",
            "range": "stddev: 0.00170627899032993",
            "extra": "mean: 59.59830611111746 msec\nrounds: 18"
          },
          {
            "name": "benchmarks/test_output_all.py::test_aoutput_all_concurrency[50]",
            "value": 3.2748858667069625,
            "unit": "iter/sec",
            "range": "stddev: 0.0029483733822444494",
            "extra": "mean: 305.3541530000075 msec\nrounds: 5"
          },
          {
            "name": "benchmarks/test_process_group.py::test_process_group_start_exit",
            "value": 61.543097031716314,
            "unit": "iter/sec",
            "range": "stddev: 0.0006746613051968927",
            "extra": "mean: 16.24877603225994 msec\nrounds: 62"
          },
          {
            "name": "benchmarks/test_pty.py::test_pty_output_relay",
            "value": 43.84854480533474,
            "unit": "iter/sec",
            "range": "stddev: 0.0014747714454026164",
            "extra": "mean: 22.805773930229424 msec\nrounds: 43"
          },
          {
            "name": "benchmarks/test_spawn_capture.py::test_spawn_capture_processkit",
            "value": 60.6272704906643,
            "unit": "iter/sec",
            "range": "stddev: 0.0006195559919491229",
            "extra": "mean: 16.494227629033457 msec\nrounds: 62"
          },
          {
            "name": "benchmarks/test_spawn_capture.py::test_spawn_capture_subprocess",
            "value": 60.642046855903686,
            "unit": "iter/sec",
            "range": "stddev: 0.0007273227254604317",
            "extra": "mean: 16.490208557375684 msec\nrounds: 61"
          },
          {
            "name": "benchmarks/test_spawn_capture.py::test_spawn_capture_asyncio_subprocess",
            "value": 60.35214395271062,
            "unit": "iter/sec",
            "range": "stddev: 0.0006132564431565004",
            "extra": "mean: 16.569419651165294 msec\nrounds: 43"
          },
          {
            "name": "benchmarks/test_streaming_throughput.py::test_stdout_lines_throughput",
            "value": 3.375728367744476,
            "unit": "iter/sec",
            "range": "stddev: 0.0026214718323064163",
            "extra": "mean: 296.23236560000805 msec\nrounds: 5"
          },
          {
            "name": "benchmarks/test_supervisor.py::test_live_supervisor_session_restarts",
            "value": 7.946945942531562,
            "unit": "iter/sec",
            "range": "stddev: 0.002065573630645516",
            "extra": "mean: 125.83450387501216 msec\nrounds: 8"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "dependabot[bot]",
            "username": "dependabot[bot]",
            "email": "49699333+dependabot[bot]@users.noreply.github.com"
          },
          "committer": {
            "name": "Zhelezniakou Anton",
            "username": "ZelAnton",
            "email": "github@zelanton.net"
          },
          "id": "c46f37c0bd3a57014a84e26f7a9671b8a9c448d5",
          "message": "Update: Bump the python-dependencies group with 3 updates\n\nBumps the python-dependencies group with 3 updates: [ruff](https://github.com/astral-sh/ruff), [hypothesis](https://github.com/HypothesisWorks/hypothesis) and griffelib.\n\n\nUpdates `ruff` from 0.16.3 to 0.16.4\n- [Release notes](https://github.com/astral-sh/ruff/releases)\n- [Changelog](https://github.com/astral-sh/ruff/blob/main/CHANGELOG.md)\n- [Commits](https://github.com/astral-sh/ruff/compare/0.16.3...0.16.4)\n\nUpdates `hypothesis` from 6.165.9 to 6.165.10\n- [Release notes](https://github.com/HypothesisWorks/hypothesis/releases)\n- [Commits](https://github.com/HypothesisWorks/hypothesis/compare/v6.165.9...v6.165.10)\n\nUpdates `griffelib` from 2.1.0 to 2.2.0\n\n---\nupdated-dependencies:\n- dependency-name: ruff\n  dependency-version: 0.16.4\n  dependency-type: direct:development\n  update-type: version-update:semver-patch\n  dependency-group: python-dependencies\n- dependency-name: hypothesis\n  dependency-version: 6.165.10\n  dependency-type: direct:development\n  update-type: version-update:semver-patch\n  dependency-group: python-dependencies\n- dependency-name: griffelib\n  dependency-version: 2.2.0\n  dependency-type: direct:development\n  update-type: version-update:semver-minor\n  dependency-group: python-dependencies\n...\n\nSigned-off-by: dependabot[bot] <support@github.com>",
          "timestamp": "2026-08-26T05:35:33Z",
          "url": "https://github.com/ZelAnton/processkit-py/commit/c46f37c0bd3a57014a84e26f7a9671b8a9c448d5"
        },
        "date": 1787930473827,
        "tool": "pytest",
        "benches": [
          {
            "name": "benchmarks/test_aoutput_as_completed.py::test_aoutput_as_completed_throughput",
            "value": 11.37361585382668,
            "unit": "iter/sec",
            "range": "stddev: 0.0038546316948355566",
            "extra": "mean: 87.92278663636662 msec\nrounds: 11"
          },
          {
            "name": "benchmarks/test_lifecycle_events.py::test_lifecycle_events_throughput",
            "value": 22.968673714980216,
            "unit": "iter/sec",
            "range": "stddev: 0.0013958133668395044",
            "extra": "mean: 43.53755956521765 msec\nrounds: 23"
          },
          {
            "name": "benchmarks/test_output_all.py::test_output_all_concurrency[1]",
            "value": 64.41264881330368,
            "unit": "iter/sec",
            "range": "stddev: 0.0004004548130384847",
            "extra": "mean: 15.524901062498486 msec\nrounds: 64"
          },
          {
            "name": "benchmarks/test_output_all.py::test_output_all_concurrency[10]",
            "value": 17.736160737485438,
            "unit": "iter/sec",
            "range": "stddev: 0.0016709920186527827",
            "extra": "mean: 56.381987894736234 msec\nrounds: 19"
          },
          {
            "name": "benchmarks/test_output_all.py::test_output_all_concurrency[50]",
            "value": 3.368150459252719,
            "unit": "iter/sec",
            "range": "stddev: 0.0016513735979206828",
            "extra": "mean: 296.89885060000165 msec\nrounds: 5"
          },
          {
            "name": "benchmarks/test_output_all.py::test_aoutput_all_concurrency[1]",
            "value": 59.3731784126301,
            "unit": "iter/sec",
            "range": "stddev: 0.0006664124959385488",
            "extra": "mean: 16.84262198412602 msec\nrounds: 63"
          },
          {
            "name": "benchmarks/test_output_all.py::test_aoutput_all_concurrency[10]",
            "value": 17.127278509992955,
            "unit": "iter/sec",
            "range": "stddev: 0.0019050832770253936",
            "extra": "mean: 58.3863921764656 msec\nrounds: 17"
          },
          {
            "name": "benchmarks/test_output_all.py::test_aoutput_all_concurrency[50]",
            "value": 3.359174271859021,
            "unit": "iter/sec",
            "range": "stddev: 0.003301130101883746",
            "extra": "mean: 297.69220620000283 msec\nrounds: 5"
          },
          {
            "name": "benchmarks/test_process_group.py::test_process_group_start_exit",
            "value": 64.09584650175086,
            "unit": "iter/sec",
            "range": "stddev: 0.0004095934592899527",
            "extra": "mean: 15.601634966669547 msec\nrounds: 60"
          },
          {
            "name": "benchmarks/test_pty.py::test_pty_output_relay",
            "value": 45.4385241032028,
            "unit": "iter/sec",
            "range": "stddev: 0.0005354833434640335",
            "extra": "mean: 22.00775706818157 msec\nrounds: 44"
          },
          {
            "name": "benchmarks/test_spawn_capture.py::test_spawn_capture_processkit",
            "value": 64.1082048659169,
            "unit": "iter/sec",
            "range": "stddev: 0.00033089382309944154",
            "extra": "mean: 15.598627384614998 msec\nrounds: 65"
          },
          {
            "name": "benchmarks/test_spawn_capture.py::test_spawn_capture_subprocess",
            "value": 64.92806183188401,
            "unit": "iter/sec",
            "range": "stddev: 0.0003442078939457617",
            "extra": "mean: 15.40166103508935 msec\nrounds: 57"
          },
          {
            "name": "benchmarks/test_spawn_capture.py::test_spawn_capture_asyncio_subprocess",
            "value": 64.36541396063343,
            "unit": "iter/sec",
            "range": "stddev: 0.00022718913078457936",
            "extra": "mean: 15.53629408196785 msec\nrounds: 61"
          },
          {
            "name": "benchmarks/test_streaming_throughput.py::test_stdout_lines_throughput",
            "value": 3.333355171254209,
            "unit": "iter/sec",
            "range": "stddev: 0.0026599710650176433",
            "extra": "mean: 299.99803459999725 msec\nrounds: 5"
          },
          {
            "name": "benchmarks/test_supervisor.py::test_live_supervisor_session_restarts",
            "value": 8.05799299687286,
            "unit": "iter/sec",
            "range": "stddev: 0.0018408550927630559",
            "extra": "mean: 124.10038087499942 msec\nrounds: 8"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "dependabot[bot]",
            "username": "dependabot[bot]",
            "email": "49699333+dependabot[bot]@users.noreply.github.com"
          },
          "committer": {
            "name": "Zhelezniakou Anton",
            "username": "ZelAnton",
            "email": "github@zelanton.net"
          },
          "id": "c46f37c0bd3a57014a84e26f7a9671b8a9c448d5",
          "message": "Update: Bump the python-dependencies group with 3 updates\n\nBumps the python-dependencies group with 3 updates: [ruff](https://github.com/astral-sh/ruff), [hypothesis](https://github.com/HypothesisWorks/hypothesis) and griffelib.\n\n\nUpdates `ruff` from 0.16.3 to 0.16.4\n- [Release notes](https://github.com/astral-sh/ruff/releases)\n- [Changelog](https://github.com/astral-sh/ruff/blob/main/CHANGELOG.md)\n- [Commits](https://github.com/astral-sh/ruff/compare/0.16.3...0.16.4)\n\nUpdates `hypothesis` from 6.165.9 to 6.165.10\n- [Release notes](https://github.com/HypothesisWorks/hypothesis/releases)\n- [Commits](https://github.com/HypothesisWorks/hypothesis/compare/v6.165.9...v6.165.10)\n\nUpdates `griffelib` from 2.1.0 to 2.2.0\n\n---\nupdated-dependencies:\n- dependency-name: ruff\n  dependency-version: 0.16.4\n  dependency-type: direct:development\n  update-type: version-update:semver-patch\n  dependency-group: python-dependencies\n- dependency-name: hypothesis\n  dependency-version: 6.165.10\n  dependency-type: direct:development\n  update-type: version-update:semver-patch\n  dependency-group: python-dependencies\n- dependency-name: griffelib\n  dependency-version: 2.2.0\n  dependency-type: direct:development\n  update-type: version-update:semver-minor\n  dependency-group: python-dependencies\n...\n\nSigned-off-by: dependabot[bot] <support@github.com>",
          "timestamp": "2026-08-26T05:35:33Z",
          "url": "https://github.com/ZelAnton/processkit-py/commit/c46f37c0bd3a57014a84e26f7a9671b8a9c448d5"
        },
        "date": 1787997772915,
        "tool": "pytest",
        "benches": [
          {
            "name": "benchmarks/test_aoutput_as_completed.py::test_aoutput_as_completed_throughput",
            "value": 11.697089511578916,
            "unit": "iter/sec",
            "range": "stddev: 0.002237598504042789",
            "extra": "mean: 85.49135227272586 msec\nrounds: 11"
          },
          {
            "name": "benchmarks/test_lifecycle_events.py::test_lifecycle_events_throughput",
            "value": 20.059882279142148,
            "unit": "iter/sec",
            "range": "stddev: 0.004436550219347619",
            "extra": "mean: 49.850741200000925 msec\nrounds: 20"
          },
          {
            "name": "benchmarks/test_output_all.py::test_output_all_concurrency[1]",
            "value": 69.23446616843935,
            "unit": "iter/sec",
            "range": "stddev: 0.00022572290065447969",
            "extra": "mean: 14.443673149253682 msec\nrounds: 67"
          },
          {
            "name": "benchmarks/test_output_all.py::test_output_all_concurrency[10]",
            "value": 18.080257499864366,
            "unit": "iter/sec",
            "range": "stddev: 0.0013966109906865308",
            "extra": "mean: 55.308946789474746 msec\nrounds: 19"
          },
          {
            "name": "benchmarks/test_output_all.py::test_output_all_concurrency[50]",
            "value": 3.500496441805567,
            "unit": "iter/sec",
            "range": "stddev: 0.003181603413123343",
            "extra": "mean: 285.6737656000007 msec\nrounds: 5"
          },
          {
            "name": "benchmarks/test_output_all.py::test_aoutput_all_concurrency[1]",
            "value": 68.02619418663352,
            "unit": "iter/sec",
            "range": "stddev: 0.0003691413642763309",
            "extra": "mean: 14.700219701493902 msec\nrounds: 67"
          },
          {
            "name": "benchmarks/test_output_all.py::test_aoutput_all_concurrency[10]",
            "value": 17.88997132442858,
            "unit": "iter/sec",
            "range": "stddev: 0.0016482461206374659",
            "extra": "mean: 55.897238842105345 msec\nrounds: 19"
          },
          {
            "name": "benchmarks/test_output_all.py::test_aoutput_all_concurrency[50]",
            "value": 3.4784025706118147,
            "unit": "iter/sec",
            "range": "stddev: 0.0029304239841131435",
            "extra": "mean: 287.48828800000297 msec\nrounds: 5"
          },
          {
            "name": "benchmarks/test_process_group.py::test_process_group_start_exit",
            "value": 69.02927719038715,
            "unit": "iter/sec",
            "range": "stddev: 0.00031297666105114825",
            "extra": "mean: 14.486606852943517 msec\nrounds: 68"
          },
          {
            "name": "benchmarks/test_pty.py::test_pty_output_relay",
            "value": 48.137068762916144,
            "unit": "iter/sec",
            "range": "stddev: 0.0006643631838244759",
            "extra": "mean: 20.77401108333336 msec\nrounds: 48"
          },
          {
            "name": "benchmarks/test_spawn_capture.py::test_spawn_capture_processkit",
            "value": 68.85233043449277,
            "unit": "iter/sec",
            "range": "stddev: 0.00021755935881046754",
            "extra": "mean: 14.523836647060428 msec\nrounds: 68"
          },
          {
            "name": "benchmarks/test_spawn_capture.py::test_spawn_capture_subprocess",
            "value": 70.06392454129929,
            "unit": "iter/sec",
            "range": "stddev: 0.00021022447513620342",
            "extra": "mean: 14.27268036363776 msec\nrounds: 66"
          },
          {
            "name": "benchmarks/test_spawn_capture.py::test_spawn_capture_asyncio_subprocess",
            "value": 68.50443079558751,
            "unit": "iter/sec",
            "range": "stddev: 0.00023826801288211581",
            "extra": "mean: 14.597595927538338 msec\nrounds: 69"
          },
          {
            "name": "benchmarks/test_streaming_throughput.py::test_stdout_lines_throughput",
            "value": 2.731380965599763,
            "unit": "iter/sec",
            "range": "stddev: 0.041455831507351285",
            "extra": "mean: 366.11516759999745 msec\nrounds: 5"
          },
          {
            "name": "benchmarks/test_supervisor.py::test_live_supervisor_session_restarts",
            "value": 8.765216292527088,
            "unit": "iter/sec",
            "range": "stddev: 0.0011149261844392447",
            "extra": "mean: 114.08731588889192 msec\nrounds: 9"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "dependabot[bot]",
            "username": "dependabot[bot]",
            "email": "49699333+dependabot[bot]@users.noreply.github.com"
          },
          "committer": {
            "name": "Zhelezniakou Anton",
            "username": "ZelAnton",
            "email": "github@zelanton.net"
          },
          "id": "c46f37c0bd3a57014a84e26f7a9671b8a9c448d5",
          "message": "Update: Bump the python-dependencies group with 3 updates\n\nBumps the python-dependencies group with 3 updates: [ruff](https://github.com/astral-sh/ruff), [hypothesis](https://github.com/HypothesisWorks/hypothesis) and griffelib.\n\n\nUpdates `ruff` from 0.16.3 to 0.16.4\n- [Release notes](https://github.com/astral-sh/ruff/releases)\n- [Changelog](https://github.com/astral-sh/ruff/blob/main/CHANGELOG.md)\n- [Commits](https://github.com/astral-sh/ruff/compare/0.16.3...0.16.4)\n\nUpdates `hypothesis` from 6.165.9 to 6.165.10\n- [Release notes](https://github.com/HypothesisWorks/hypothesis/releases)\n- [Commits](https://github.com/HypothesisWorks/hypothesis/compare/v6.165.9...v6.165.10)\n\nUpdates `griffelib` from 2.1.0 to 2.2.0\n\n---\nupdated-dependencies:\n- dependency-name: ruff\n  dependency-version: 0.16.4\n  dependency-type: direct:development\n  update-type: version-update:semver-patch\n  dependency-group: python-dependencies\n- dependency-name: hypothesis\n  dependency-version: 6.165.10\n  dependency-type: direct:development\n  update-type: version-update:semver-patch\n  dependency-group: python-dependencies\n- dependency-name: griffelib\n  dependency-version: 2.2.0\n  dependency-type: direct:development\n  update-type: version-update:semver-minor\n  dependency-group: python-dependencies\n...\n\nSigned-off-by: dependabot[bot] <support@github.com>",
          "timestamp": "2026-08-26T05:35:33Z",
          "url": "https://github.com/ZelAnton/processkit-py/commit/c46f37c0bd3a57014a84e26f7a9671b8a9c448d5"
        },
        "date": 1788081202284,
        "tool": "pytest",
        "benches": [
          {
            "name": "benchmarks/test_aoutput_as_completed.py::test_aoutput_as_completed_throughput",
            "value": 11.343620650466212,
            "unit": "iter/sec",
            "range": "stddev: 0.002329577278725431",
            "extra": "mean: 88.1552751818178 msec\nrounds: 11"
          },
          {
            "name": "benchmarks/test_lifecycle_events.py::test_lifecycle_events_throughput",
            "value": 23.620781587465544,
            "unit": "iter/sec",
            "range": "stddev: 0.0009240869120243317",
            "extra": "mean: 42.33560165217622 msec\nrounds: 23"
          },
          {
            "name": "benchmarks/test_output_all.py::test_output_all_concurrency[1]",
            "value": 62.78847360655036,
            "unit": "iter/sec",
            "range": "stddev: 0.0004243969672070771",
            "extra": "mean: 15.926490047620392 msec\nrounds: 63"
          },
          {
            "name": "benchmarks/test_output_all.py::test_output_all_concurrency[10]",
            "value": 17.951259995449348,
            "unit": "iter/sec",
            "range": "stddev: 0.0012838919964757623",
            "extra": "mean: 55.70639611110866 msec\nrounds: 18"
          },
          {
            "name": "benchmarks/test_output_all.py::test_output_all_concurrency[50]",
            "value": 3.371914093261731,
            "unit": "iter/sec",
            "range": "stddev: 0.002790778211924951",
            "extra": "mean: 296.567460600005 msec\nrounds: 5"
          },
          {
            "name": "benchmarks/test_output_all.py::test_aoutput_all_concurrency[1]",
            "value": 62.75350129748254,
            "unit": "iter/sec",
            "range": "stddev: 0.0004711114961097999",
            "extra": "mean: 15.93536582539844 msec\nrounds: 63"
          },
          {
            "name": "benchmarks/test_output_all.py::test_aoutput_all_concurrency[10]",
            "value": 17.187160568497106,
            "unit": "iter/sec",
            "range": "stddev: 0.00142429862659508",
            "extra": "mean: 58.18296722222587 msec\nrounds: 18"
          },
          {
            "name": "benchmarks/test_output_all.py::test_aoutput_all_concurrency[50]",
            "value": 3.3408897912721076,
            "unit": "iter/sec",
            "range": "stddev: 0.0037961691485872114",
            "extra": "mean: 299.32145700000206 msec\nrounds: 5"
          },
          {
            "name": "benchmarks/test_process_group.py::test_process_group_start_exit",
            "value": 63.33282444235846,
            "unit": "iter/sec",
            "range": "stddev: 0.00026517596502193577",
            "extra": "mean: 15.789600555556099 msec\nrounds: 63"
          },
          {
            "name": "benchmarks/test_pty.py::test_pty_output_relay",
            "value": 46.137703399537564,
            "unit": "iter/sec",
            "range": "stddev: 0.0005103286503358012",
            "extra": "mean: 21.674247444445253 msec\nrounds: 45"
          },
          {
            "name": "benchmarks/test_spawn_capture.py::test_spawn_capture_processkit",
            "value": 63.97518890258324,
            "unit": "iter/sec",
            "range": "stddev: 0.00024811374050515335",
            "extra": "mean: 15.631059746032593 msec\nrounds: 63"
          },
          {
            "name": "benchmarks/test_spawn_capture.py::test_spawn_capture_subprocess",
            "value": 65.83086700732201,
            "unit": "iter/sec",
            "range": "stddev: 0.0007576015453952172",
            "extra": "mean: 15.190442500001943 msec\nrounds: 66"
          },
          {
            "name": "benchmarks/test_spawn_capture.py::test_spawn_capture_asyncio_subprocess",
            "value": 64.94604566665328,
            "unit": "iter/sec",
            "range": "stddev: 0.0002685361829009659",
            "extra": "mean: 15.39739624999914 msec\nrounds: 64"
          },
          {
            "name": "benchmarks/test_streaming_throughput.py::test_stdout_lines_throughput",
            "value": 3.4110956813458007,
            "unit": "iter/sec",
            "range": "stddev: 0.0036380964503890446",
            "extra": "mean: 293.16093519999527 msec\nrounds: 5"
          },
          {
            "name": "benchmarks/test_supervisor.py::test_live_supervisor_session_restarts",
            "value": 8.306591676627594,
            "unit": "iter/sec",
            "range": "stddev: 0.0006682128111703255",
            "extra": "mean: 120.38631955555464 msec\nrounds: 9"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "dependabot[bot]",
            "username": "dependabot[bot]",
            "email": "49699333+dependabot[bot]@users.noreply.github.com"
          },
          "committer": {
            "name": "Zhelezniakou Anton",
            "username": "ZelAnton",
            "email": "github@zelanton.net"
          },
          "id": "c46f37c0bd3a57014a84e26f7a9671b8a9c448d5",
          "message": "Update: Bump the python-dependencies group with 3 updates\n\nBumps the python-dependencies group with 3 updates: [ruff](https://github.com/astral-sh/ruff), [hypothesis](https://github.com/HypothesisWorks/hypothesis) and griffelib.\n\n\nUpdates `ruff` from 0.16.3 to 0.16.4\n- [Release notes](https://github.com/astral-sh/ruff/releases)\n- [Changelog](https://github.com/astral-sh/ruff/blob/main/CHANGELOG.md)\n- [Commits](https://github.com/astral-sh/ruff/compare/0.16.3...0.16.4)\n\nUpdates `hypothesis` from 6.165.9 to 6.165.10\n- [Release notes](https://github.com/HypothesisWorks/hypothesis/releases)\n- [Commits](https://github.com/HypothesisWorks/hypothesis/compare/v6.165.9...v6.165.10)\n\nUpdates `griffelib` from 2.1.0 to 2.2.0\n\n---\nupdated-dependencies:\n- dependency-name: ruff\n  dependency-version: 0.16.4\n  dependency-type: direct:development\n  update-type: version-update:semver-patch\n  dependency-group: python-dependencies\n- dependency-name: hypothesis\n  dependency-version: 6.165.10\n  dependency-type: direct:development\n  update-type: version-update:semver-patch\n  dependency-group: python-dependencies\n- dependency-name: griffelib\n  dependency-version: 2.2.0\n  dependency-type: direct:development\n  update-type: version-update:semver-minor\n  dependency-group: python-dependencies\n...\n\nSigned-off-by: dependabot[bot] <support@github.com>",
          "timestamp": "2026-08-26T05:35:33Z",
          "url": "https://github.com/ZelAnton/processkit-py/commit/c46f37c0bd3a57014a84e26f7a9671b8a9c448d5"
        },
        "date": 1788169393051,
        "tool": "pytest",
        "benches": [
          {
            "name": "benchmarks/test_aoutput_as_completed.py::test_aoutput_as_completed_throughput",
            "value": 11.46878508806401,
            "unit": "iter/sec",
            "range": "stddev: 0.0020791572425009",
            "extra": "mean: 87.19319372727082 msec\nrounds: 11"
          },
          {
            "name": "benchmarks/test_lifecycle_events.py::test_lifecycle_events_throughput",
            "value": 18.39047916298456,
            "unit": "iter/sec",
            "range": "stddev: 0.004741022732740781",
            "extra": "mean: 54.375962210530666 msec\nrounds: 19"
          },
          {
            "name": "benchmarks/test_output_all.py::test_output_all_concurrency[1]",
            "value": 67.02622950320882,
            "unit": "iter/sec",
            "range": "stddev: 0.00037272894829791286",
            "extra": "mean: 14.91953235937471 msec\nrounds: 64"
          },
          {
            "name": "benchmarks/test_output_all.py::test_output_all_concurrency[10]",
            "value": 17.67193624922711,
            "unit": "iter/sec",
            "range": "stddev: 0.002102256432201331",
            "extra": "mean: 56.586894944448176 msec\nrounds: 18"
          },
          {
            "name": "benchmarks/test_output_all.py::test_output_all_concurrency[50]",
            "value": 3.419683721386328,
            "unit": "iter/sec",
            "range": "stddev: 0.0015750948205105017",
            "extra": "mean: 292.4247039999955 msec\nrounds: 5"
          },
          {
            "name": "benchmarks/test_output_all.py::test_aoutput_all_concurrency[1]",
            "value": 64.45819514182338,
            "unit": "iter/sec",
            "range": "stddev: 0.00028915038185445003",
            "extra": "mean: 15.513931126984891 msec\nrounds: 63"
          },
          {
            "name": "benchmarks/test_output_all.py::test_aoutput_all_concurrency[10]",
            "value": 17.129674031525465,
            "unit": "iter/sec",
            "range": "stddev: 0.0015611944344562014",
            "extra": "mean: 58.3782270555528 msec\nrounds: 18"
          },
          {
            "name": "benchmarks/test_output_all.py::test_aoutput_all_concurrency[50]",
            "value": 3.394749982217639,
            "unit": "iter/sec",
            "range": "stddev: 0.0008720239252958023",
            "extra": "mean: 294.57250319999844 msec\nrounds: 5"
          },
          {
            "name": "benchmarks/test_process_group.py::test_process_group_start_exit",
            "value": 66.7242378892886,
            "unit": "iter/sec",
            "range": "stddev: 0.0002548203301494289",
            "extra": "mean: 14.987057651512455 msec\nrounds: 66"
          },
          {
            "name": "benchmarks/test_pty.py::test_pty_output_relay",
            "value": 46.459639851840784,
            "unit": "iter/sec",
            "range": "stddev: 0.0004231567768083794",
            "extra": "mean: 21.524058369565232 msec\nrounds: 46"
          },
          {
            "name": "benchmarks/test_spawn_capture.py::test_spawn_capture_processkit",
            "value": 66.56838769353465,
            "unit": "iter/sec",
            "range": "stddev: 0.00031406952871797076",
            "extra": "mean: 15.02214541538496 msec\nrounds: 65"
          },
          {
            "name": "benchmarks/test_spawn_capture.py::test_spawn_capture_subprocess",
            "value": 68.77537467448454,
            "unit": "iter/sec",
            "range": "stddev: 0.00025484445473339883",
            "extra": "mean: 14.540088000000342 msec\nrounds: 67"
          },
          {
            "name": "benchmarks/test_spawn_capture.py::test_spawn_capture_asyncio_subprocess",
            "value": 66.7458726453447,
            "unit": "iter/sec",
            "range": "stddev: 0.000338608504635654",
            "extra": "mean: 14.982199803027768 msec\nrounds: 66"
          },
          {
            "name": "benchmarks/test_streaming_throughput.py::test_stdout_lines_throughput",
            "value": 2.4161259560402577,
            "unit": "iter/sec",
            "range": "stddev: 0.022483766827839133",
            "extra": "mean: 413.88570720000075 msec\nrounds: 5"
          },
          {
            "name": "benchmarks/test_supervisor.py::test_live_supervisor_session_restarts",
            "value": 8.446541325649457,
            "unit": "iter/sec",
            "range": "stddev: 0.0035662980024576594",
            "extra": "mean: 118.39165422222209 msec\nrounds: 9"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "dependabot[bot]",
            "username": "dependabot[bot]",
            "email": "49699333+dependabot[bot]@users.noreply.github.com"
          },
          "committer": {
            "name": "Zhelezniakou Anton",
            "username": "ZelAnton",
            "email": "github@zelanton.net"
          },
          "id": "c46f37c0bd3a57014a84e26f7a9671b8a9c448d5",
          "message": "Update: Bump the python-dependencies group with 3 updates\n\nBumps the python-dependencies group with 3 updates: [ruff](https://github.com/astral-sh/ruff), [hypothesis](https://github.com/HypothesisWorks/hypothesis) and griffelib.\n\n\nUpdates `ruff` from 0.16.3 to 0.16.4\n- [Release notes](https://github.com/astral-sh/ruff/releases)\n- [Changelog](https://github.com/astral-sh/ruff/blob/main/CHANGELOG.md)\n- [Commits](https://github.com/astral-sh/ruff/compare/0.16.3...0.16.4)\n\nUpdates `hypothesis` from 6.165.9 to 6.165.10\n- [Release notes](https://github.com/HypothesisWorks/hypothesis/releases)\n- [Commits](https://github.com/HypothesisWorks/hypothesis/compare/v6.165.9...v6.165.10)\n\nUpdates `griffelib` from 2.1.0 to 2.2.0\n\n---\nupdated-dependencies:\n- dependency-name: ruff\n  dependency-version: 0.16.4\n  dependency-type: direct:development\n  update-type: version-update:semver-patch\n  dependency-group: python-dependencies\n- dependency-name: hypothesis\n  dependency-version: 6.165.10\n  dependency-type: direct:development\n  update-type: version-update:semver-patch\n  dependency-group: python-dependencies\n- dependency-name: griffelib\n  dependency-version: 2.2.0\n  dependency-type: direct:development\n  update-type: version-update:semver-minor\n  dependency-group: python-dependencies\n...\n\nSigned-off-by: dependabot[bot] <support@github.com>",
          "timestamp": "2026-08-26T05:35:33Z",
          "url": "https://github.com/ZelAnton/processkit-py/commit/c46f37c0bd3a57014a84e26f7a9671b8a9c448d5"
        },
        "date": 1788251896384,
        "tool": "pytest",
        "benches": [
          {
            "name": "benchmarks/test_aoutput_as_completed.py::test_aoutput_as_completed_throughput",
            "value": 14.737080333011205,
            "unit": "iter/sec",
            "range": "stddev: 0.0020541643269148292",
            "extra": "mean: 67.85604593333119 msec\nrounds: 15"
          },
          {
            "name": "benchmarks/test_lifecycle_events.py::test_lifecycle_events_throughput",
            "value": 28.070880101695604,
            "unit": "iter/sec",
            "range": "stddev: 0.0023190597824397775",
            "extra": "mean: 35.624105705884 msec\nrounds: 34"
          },
          {
            "name": "benchmarks/test_output_all.py::test_output_all_concurrency[1]",
            "value": 86.94779527677623,
            "unit": "iter/sec",
            "range": "stddev: 0.0002347276210061603",
            "extra": "mean: 11.50115419047434 msec\nrounds: 84"
          },
          {
            "name": "benchmarks/test_output_all.py::test_output_all_concurrency[10]",
            "value": 23.00728204730359,
            "unit": "iter/sec",
            "range": "stddev: 0.0011909636343634682",
            "extra": "mean: 43.46449954166568 msec\nrounds: 24"
          },
          {
            "name": "benchmarks/test_output_all.py::test_output_all_concurrency[50]",
            "value": 4.670740383672952,
            "unit": "iter/sec",
            "range": "stddev: 0.0013886301608450047",
            "extra": "mean: 214.098819000003 msec\nrounds: 5"
          },
          {
            "name": "benchmarks/test_output_all.py::test_aoutput_all_concurrency[1]",
            "value": 84.53315862440267,
            "unit": "iter/sec",
            "range": "stddev: 0.00020182508284333992",
            "extra": "mean: 11.829677445784265 msec\nrounds: 83"
          },
          {
            "name": "benchmarks/test_output_all.py::test_aoutput_all_concurrency[10]",
            "value": 22.882942012654883,
            "unit": "iter/sec",
            "range": "stddev: 0.001039066560127717",
            "extra": "mean: 43.70067447826302 msec\nrounds: 23"
          },
          {
            "name": "benchmarks/test_output_all.py::test_aoutput_all_concurrency[50]",
            "value": 4.643111518706507,
            "unit": "iter/sec",
            "range": "stddev: 0.0024247872274381164",
            "extra": "mean: 215.37281540000208 msec\nrounds: 5"
          },
          {
            "name": "benchmarks/test_process_group.py::test_process_group_start_exit",
            "value": 87.19907828608348,
            "unit": "iter/sec",
            "range": "stddev: 0.00019456653602328494",
            "extra": "mean: 11.468011126438649 msec\nrounds: 87"
          },
          {
            "name": "benchmarks/test_pty.py::test_pty_output_relay",
            "value": 65.06403632181633,
            "unit": "iter/sec",
            "range": "stddev: 0.00047798330844890966",
            "extra": "mean: 15.36947377586371 msec\nrounds: 58"
          },
          {
            "name": "benchmarks/test_spawn_capture.py::test_spawn_capture_processkit",
            "value": 88.41440547290621,
            "unit": "iter/sec",
            "range": "stddev: 0.00010798004958754764",
            "extra": "mean: 11.310374080459557 msec\nrounds: 87"
          },
          {
            "name": "benchmarks/test_spawn_capture.py::test_spawn_capture_subprocess",
            "value": 89.00039302573776,
            "unit": "iter/sec",
            "range": "stddev: 0.00014024999649315576",
            "extra": "mean: 11.235905438201973 msec\nrounds: 89"
          },
          {
            "name": "benchmarks/test_spawn_capture.py::test_spawn_capture_asyncio_subprocess",
            "value": 85.30412892290768,
            "unit": "iter/sec",
            "range": "stddev: 0.000940154905328692",
            "extra": "mean: 11.722761988505093 msec\nrounds: 87"
          },
          {
            "name": "benchmarks/test_streaming_throughput.py::test_stdout_lines_throughput",
            "value": 4.05821278328394,
            "unit": "iter/sec",
            "range": "stddev: 0.009164459638144256",
            "extra": "mean: 246.41389039999808 msec\nrounds: 5"
          },
          {
            "name": "benchmarks/test_supervisor.py::test_live_supervisor_session_restarts",
            "value": 10.686932043300539,
            "unit": "iter/sec",
            "range": "stddev: 0.001262288688038289",
            "extra": "mean: 93.57222409090582 msec\nrounds: 11"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "dependabot[bot]",
            "username": "dependabot[bot]",
            "email": "49699333+dependabot[bot]@users.noreply.github.com"
          },
          "committer": {
            "name": "Zhelezniakou Anton",
            "username": "ZelAnton",
            "email": "github@zelanton.net"
          },
          "id": "c46f37c0bd3a57014a84e26f7a9671b8a9c448d5",
          "message": "Update: Bump the python-dependencies group with 3 updates\n\nBumps the python-dependencies group with 3 updates: [ruff](https://github.com/astral-sh/ruff), [hypothesis](https://github.com/HypothesisWorks/hypothesis) and griffelib.\n\n\nUpdates `ruff` from 0.16.3 to 0.16.4\n- [Release notes](https://github.com/astral-sh/ruff/releases)\n- [Changelog](https://github.com/astral-sh/ruff/blob/main/CHANGELOG.md)\n- [Commits](https://github.com/astral-sh/ruff/compare/0.16.3...0.16.4)\n\nUpdates `hypothesis` from 6.165.9 to 6.165.10\n- [Release notes](https://github.com/HypothesisWorks/hypothesis/releases)\n- [Commits](https://github.com/HypothesisWorks/hypothesis/compare/v6.165.9...v6.165.10)\n\nUpdates `griffelib` from 2.1.0 to 2.2.0\n\n---\nupdated-dependencies:\n- dependency-name: ruff\n  dependency-version: 0.16.4\n  dependency-type: direct:development\n  update-type: version-update:semver-patch\n  dependency-group: python-dependencies\n- dependency-name: hypothesis\n  dependency-version: 6.165.10\n  dependency-type: direct:development\n  update-type: version-update:semver-patch\n  dependency-group: python-dependencies\n- dependency-name: griffelib\n  dependency-version: 2.2.0\n  dependency-type: direct:development\n  update-type: version-update:semver-minor\n  dependency-group: python-dependencies\n...\n\nSigned-off-by: dependabot[bot] <support@github.com>",
          "timestamp": "2026-08-26T05:35:33Z",
          "url": "https://github.com/ZelAnton/processkit-py/commit/c46f37c0bd3a57014a84e26f7a9671b8a9c448d5"
        },
        "date": 1788335682833,
        "tool": "pytest",
        "benches": [
          {
            "name": "benchmarks/test_aoutput_as_completed.py::test_aoutput_as_completed_throughput",
            "value": 11.629717782811586,
            "unit": "iter/sec",
            "range": "stddev: 0.0029743570168280255",
            "extra": "mean: 85.98660936364024 msec\nrounds: 11"
          },
          {
            "name": "benchmarks/test_lifecycle_events.py::test_lifecycle_events_throughput",
            "value": 18.796069047760607,
            "unit": "iter/sec",
            "range": "stddev: 0.0035863241200238156",
            "extra": "mean: 53.20261366666673 msec\nrounds: 21"
          },
          {
            "name": "benchmarks/test_output_all.py::test_output_all_concurrency[1]",
            "value": 68.61574419465612,
            "unit": "iter/sec",
            "range": "stddev: 0.0003546676248732708",
            "extra": "mean: 14.573914656716369 msec\nrounds: 67"
          },
          {
            "name": "benchmarks/test_output_all.py::test_output_all_concurrency[10]",
            "value": 18.08110496605676,
            "unit": "iter/sec",
            "range": "stddev: 0.001388011366348153",
            "extra": "mean: 55.30635444444777 msec\nrounds: 18"
          },
          {
            "name": "benchmarks/test_output_all.py::test_output_all_concurrency[50]",
            "value": 3.502196863652169,
            "unit": "iter/sec",
            "range": "stddev: 0.001057761045127565",
            "extra": "mean: 285.5350623999982 msec\nrounds: 5"
          },
          {
            "name": "benchmarks/test_output_all.py::test_aoutput_all_concurrency[1]",
            "value": 67.15185296975004,
            "unit": "iter/sec",
            "range": "stddev: 0.000346603336254494",
            "extra": "mean: 14.891621835818453 msec\nrounds: 67"
          },
          {
            "name": "benchmarks/test_output_all.py::test_aoutput_all_concurrency[10]",
            "value": 17.888828675644184,
            "unit": "iter/sec",
            "range": "stddev: 0.0016207961334418096",
            "extra": "mean: 55.90080927777623 msec\nrounds: 18"
          },
          {
            "name": "benchmarks/test_output_all.py::test_aoutput_all_concurrency[50]",
            "value": 3.475267722409743,
            "unit": "iter/sec",
            "range": "stddev: 0.003974631740657453",
            "extra": "mean: 287.74761540000213 msec\nrounds: 5"
          },
          {
            "name": "benchmarks/test_process_group.py::test_process_group_start_exit",
            "value": 69.42222744518227,
            "unit": "iter/sec",
            "range": "stddev: 0.0002156786436846475",
            "extra": "mean: 14.40460839130562 msec\nrounds: 69"
          },
          {
            "name": "benchmarks/test_pty.py::test_pty_output_relay",
            "value": 48.883871523691994,
            "unit": "iter/sec",
            "range": "stddev: 0.0005648089911706322",
            "extra": "mean: 20.456644877551103 msec\nrounds: 49"
          },
          {
            "name": "benchmarks/test_spawn_capture.py::test_spawn_capture_processkit",
            "value": 68.46943065572624,
            "unit": "iter/sec",
            "range": "stddev: 0.00033229280358942263",
            "extra": "mean: 14.605057913043531 msec\nrounds: 69"
          },
          {
            "name": "benchmarks/test_spawn_capture.py::test_spawn_capture_subprocess",
            "value": 70.19467328987861,
            "unit": "iter/sec",
            "range": "stddev: 0.00020959965631873808",
            "extra": "mean: 14.246095225350816 msec\nrounds: 71"
          },
          {
            "name": "benchmarks/test_spawn_capture.py::test_spawn_capture_asyncio_subprocess",
            "value": 68.09467785218807,
            "unit": "iter/sec",
            "range": "stddev: 0.0003827606216716603",
            "extra": "mean: 14.685435507466275 msec\nrounds: 67"
          },
          {
            "name": "benchmarks/test_streaming_throughput.py::test_stdout_lines_throughput",
            "value": 2.7920216063920202,
            "unit": "iter/sec",
            "range": "stddev: 0.03205322759470164",
            "extra": "mean: 358.1634173999987 msec\nrounds: 5"
          },
          {
            "name": "benchmarks/test_supervisor.py::test_live_supervisor_session_restarts",
            "value": 8.839471077204953,
            "unit": "iter/sec",
            "range": "stddev: 0.0013191233862572295",
            "extra": "mean: 113.12894077777793 msec\nrounds: 9"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "dependabot[bot]",
            "username": "dependabot[bot]",
            "email": "49699333+dependabot[bot]@users.noreply.github.com"
          },
          "committer": {
            "name": "Zhelezniakou Anton",
            "username": "ZelAnton",
            "email": "github@zelanton.net"
          },
          "id": "c46f37c0bd3a57014a84e26f7a9671b8a9c448d5",
          "message": "Update: Bump the python-dependencies group with 3 updates\n\nBumps the python-dependencies group with 3 updates: [ruff](https://github.com/astral-sh/ruff), [hypothesis](https://github.com/HypothesisWorks/hypothesis) and griffelib.\n\n\nUpdates `ruff` from 0.16.3 to 0.16.4\n- [Release notes](https://github.com/astral-sh/ruff/releases)\n- [Changelog](https://github.com/astral-sh/ruff/blob/main/CHANGELOG.md)\n- [Commits](https://github.com/astral-sh/ruff/compare/0.16.3...0.16.4)\n\nUpdates `hypothesis` from 6.165.9 to 6.165.10\n- [Release notes](https://github.com/HypothesisWorks/hypothesis/releases)\n- [Commits](https://github.com/HypothesisWorks/hypothesis/compare/v6.165.9...v6.165.10)\n\nUpdates `griffelib` from 2.1.0 to 2.2.0\n\n---\nupdated-dependencies:\n- dependency-name: ruff\n  dependency-version: 0.16.4\n  dependency-type: direct:development\n  update-type: version-update:semver-patch\n  dependency-group: python-dependencies\n- dependency-name: hypothesis\n  dependency-version: 6.165.10\n  dependency-type: direct:development\n  update-type: version-update:semver-patch\n  dependency-group: python-dependencies\n- dependency-name: griffelib\n  dependency-version: 2.2.0\n  dependency-type: direct:development\n  update-type: version-update:semver-minor\n  dependency-group: python-dependencies\n...\n\nSigned-off-by: dependabot[bot] <support@github.com>",
          "timestamp": "2026-08-26T05:35:33Z",
          "url": "https://github.com/ZelAnton/processkit-py/commit/c46f37c0bd3a57014a84e26f7a9671b8a9c448d5"
        },
        "date": 1788422561501,
        "tool": "pytest",
        "benches": [
          {
            "name": "benchmarks/test_aoutput_as_completed.py::test_aoutput_as_completed_throughput",
            "value": 11.247773854658117,
            "unit": "iter/sec",
            "range": "stddev: 0.003329829249454909",
            "extra": "mean: 88.90648166666892 msec\nrounds: 12"
          },
          {
            "name": "benchmarks/test_lifecycle_events.py::test_lifecycle_events_throughput",
            "value": 18.675102238013118,
            "unit": "iter/sec",
            "range": "stddev: 0.0046873527682066585",
            "extra": "mean: 53.547230277781445 msec\nrounds: 18"
          },
          {
            "name": "benchmarks/test_output_all.py::test_output_all_concurrency[1]",
            "value": 69.45202671625064,
            "unit": "iter/sec",
            "range": "stddev: 0.0002523779284108681",
            "extra": "mean: 14.398427911766271 msec\nrounds: 68"
          },
          {
            "name": "benchmarks/test_output_all.py::test_output_all_concurrency[10]",
            "value": 18.15908320079905,
            "unit": "iter/sec",
            "range": "stddev: 0.001062388312931959",
            "extra": "mean: 55.06885942105256 msec\nrounds: 19"
          },
          {
            "name": "benchmarks/test_output_all.py::test_output_all_concurrency[50]",
            "value": 3.4676534419188214,
            "unit": "iter/sec",
            "range": "stddev: 0.0012186645110954235",
            "extra": "mean: 288.37945220000165 msec\nrounds: 5"
          },
          {
            "name": "benchmarks/test_output_all.py::test_aoutput_all_concurrency[1]",
            "value": 66.56484685808348,
            "unit": "iter/sec",
            "range": "stddev: 0.0005517291271205726",
            "extra": "mean: 15.022944500000188 msec\nrounds: 66"
          },
          {
            "name": "benchmarks/test_output_all.py::test_aoutput_all_concurrency[10]",
            "value": 16.9817872539336,
            "unit": "iter/sec",
            "range": "stddev: 0.0023268207737779296",
            "extra": "mean: 58.886616882352214 msec\nrounds: 17"
          },
          {
            "name": "benchmarks/test_output_all.py::test_aoutput_all_concurrency[50]",
            "value": 3.4444710067505455,
            "unit": "iter/sec",
            "range": "stddev: 0.0034628519986239516",
            "extra": "mean: 290.32034179999755 msec\nrounds: 5"
          },
          {
            "name": "benchmarks/test_process_group.py::test_process_group_start_exit",
            "value": 68.36432999031793,
            "unit": "iter/sec",
            "range": "stddev: 0.0005346149559046188",
            "extra": "mean: 14.627511161765566 msec\nrounds: 68"
          },
          {
            "name": "benchmarks/test_pty.py::test_pty_output_relay",
            "value": 44.70037681613149,
            "unit": "iter/sec",
            "range": "stddev: 0.0008622582375140665",
            "extra": "mean: 22.37117606666617 msec\nrounds: 45"
          },
          {
            "name": "benchmarks/test_spawn_capture.py::test_spawn_capture_processkit",
            "value": 64.92861351050499,
            "unit": "iter/sec",
            "range": "stddev: 0.0004154346035416566",
            "extra": "mean: 15.401530171874178 msec\nrounds: 64"
          },
          {
            "name": "benchmarks/test_spawn_capture.py::test_spawn_capture_subprocess",
            "value": 68.95157559642783,
            "unit": "iter/sec",
            "range": "stddev: 0.0004049487719562038",
            "extra": "mean: 14.502931823530469 msec\nrounds: 68"
          },
          {
            "name": "benchmarks/test_spawn_capture.py::test_spawn_capture_asyncio_subprocess",
            "value": 69.00688315645941,
            "unit": "iter/sec",
            "range": "stddev: 0.00016363404911198974",
            "extra": "mean: 14.491308029848247 msec\nrounds: 67"
          },
          {
            "name": "benchmarks/test_streaming_throughput.py::test_stdout_lines_throughput",
            "value": 2.508732393205542,
            "unit": "iter/sec",
            "range": "stddev: 0.01709584887509985",
            "extra": "mean: 398.60768039999925 msec\nrounds: 5"
          },
          {
            "name": "benchmarks/test_supervisor.py::test_live_supervisor_session_restarts",
            "value": 8.626302560544698,
            "unit": "iter/sec",
            "range": "stddev: 0.00062154086488677",
            "extra": "mean: 115.924521888884 msec\nrounds: 9"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "dependabot[bot]",
            "username": "dependabot[bot]",
            "email": "49699333+dependabot[bot]@users.noreply.github.com"
          },
          "committer": {
            "name": "Zhelezniakou Anton",
            "username": "ZelAnton",
            "email": "github@zelanton.net"
          },
          "id": "e56827e7c1d0bcfb445cda9595a4cc2f42a7f5a5",
          "message": "Update: Bump the python-dependencies group with 4 updates\n\nBumps the python-dependencies group with 4 updates: [maturin](https://github.com/pyo3/maturin), [ruff](https://github.com/astral-sh/ruff), [hypothesis](https://github.com/HypothesisWorks/hypothesis) and [pytest-benchmark](https://github.com/ionelmc/pytest-benchmark).\n\n\nUpdates `maturin` from 1.14.1 to 1.15.0\n- [Release notes](https://github.com/pyo3/maturin/releases)\n- [Changelog](https://github.com/PyO3/maturin/blob/main/Changelog.md)\n- [Commits](https://github.com/pyo3/maturin/compare/v1.14.1...v1.15.0)\n\nUpdates `ruff` from 0.16.4 to 0.16.5\n- [Release notes](https://github.com/astral-sh/ruff/releases)\n- [Changelog](https://github.com/astral-sh/ruff/blob/main/CHANGELOG.md)\n- [Commits](https://github.com/astral-sh/ruff/compare/0.16.4...0.16.5)\n\nUpdates `hypothesis` from 6.165.10 to 6.167.0\n- [Release notes](https://github.com/HypothesisWorks/hypothesis/releases)\n- [Commits](https://github.com/HypothesisWorks/hypothesis/compare/v6.165.10...v6.167.0)\n\nUpdates `pytest-benchmark` from 5.2.3 to 5.3.0\n- [Release notes](https://github.com/ionelmc/pytest-benchmark/releases)\n- [Changelog](https://github.com/ionelmc/pytest-benchmark/blob/master/CHANGELOG.rst)\n- [Commits](https://github.com/ionelmc/pytest-benchmark/compare/v5.2.3...v5.3.0)\n\n---\nupdated-dependencies:\n- dependency-name: maturin\n  dependency-version: 1.15.0\n  dependency-type: direct:development\n  update-type: version-update:semver-minor\n  dependency-group: python-dependencies\n- dependency-name: ruff\n  dependency-version: 0.16.5\n  dependency-type: direct:development\n  update-type: version-update:semver-patch\n  dependency-group: python-dependencies\n- dependency-name: hypothesis\n  dependency-version: 6.167.0\n  dependency-type: direct:development\n  update-type: version-update:semver-minor\n  dependency-group: python-dependencies\n- dependency-name: pytest-benchmark\n  dependency-version: 5.3.0\n  dependency-type: direct:development\n  update-type: version-update:semver-minor\n  dependency-group: python-dependencies\n...\n\nSigned-off-by: dependabot[bot] <support@github.com>",
          "timestamp": "2026-09-02T05:35:51Z",
          "url": "https://github.com/ZelAnton/processkit-py/commit/e56827e7c1d0bcfb445cda9595a4cc2f42a7f5a5"
        },
        "date": 1788508733211,
        "tool": "pytest",
        "benches": [
          {
            "name": "benchmarks/test_aoutput_as_completed.py::test_aoutput_as_completed_throughput",
            "value": 11.256227095765176,
            "unit": "iter/sec",
            "range": "stddev: 0.005154452875264123",
            "extra": "mean: 88.83971436363615 msec\nrounds: 11"
          },
          {
            "name": "benchmarks/test_lifecycle_events.py::test_lifecycle_events_throughput",
            "value": 19.261707446470236,
            "unit": "iter/sec",
            "range": "stddev: 0.005112672496127006",
            "extra": "mean: 51.916477434779694 msec\nrounds: 23"
          },
          {
            "name": "benchmarks/test_output_all.py::test_output_all_concurrency[1]",
            "value": 69.01893783125622,
            "unit": "iter/sec",
            "range": "stddev: 0.00016986152054066043",
            "extra": "mean: 14.488777014286873 msec\nrounds: 70"
          },
          {
            "name": "benchmarks/test_output_all.py::test_output_all_concurrency[10]",
            "value": 18.20603012866627,
            "unit": "iter/sec",
            "range": "stddev: 0.0013284221064309384",
            "extra": "mean: 54.92685626315931 msec\nrounds: 19"
          },
          {
            "name": "benchmarks/test_output_all.py::test_output_all_concurrency[50]",
            "value": 3.454302538444485,
            "unit": "iter/sec",
            "range": "stddev: 0.0007057444466105596",
            "extra": "mean: 289.4940408000025 msec\nrounds: 5"
          },
          {
            "name": "benchmarks/test_output_all.py::test_aoutput_all_concurrency[1]",
            "value": 67.99013341605304,
            "unit": "iter/sec",
            "range": "stddev: 0.00019708257231817894",
            "extra": "mean: 14.708016439395479 msec\nrounds: 66"
          },
          {
            "name": "benchmarks/test_output_all.py::test_aoutput_all_concurrency[10]",
            "value": 17.752760937736085,
            "unit": "iter/sec",
            "range": "stddev: 0.0012600582621808078",
            "extra": "mean: 56.32926638888907 msec\nrounds: 18"
          },
          {
            "name": "benchmarks/test_output_all.py::test_aoutput_all_concurrency[50]",
            "value": 3.441086999411501,
            "unit": "iter/sec",
            "range": "stddev: 0.0016547802618210497",
            "extra": "mean: 290.60584639999547 msec\nrounds: 5"
          },
          {
            "name": "benchmarks/test_process_group.py::test_process_group_start_exit",
            "value": 69.46404235628468,
            "unit": "iter/sec",
            "range": "stddev: 0.00027338386160279896",
            "extra": "mean: 14.395937323528456 msec\nrounds: 68"
          },
          {
            "name": "benchmarks/test_pty.py::test_pty_output_relay",
            "value": 48.84858362401626,
            "unit": "iter/sec",
            "range": "stddev: 0.0004333558586796931",
            "extra": "mean: 20.471422625002234 msec\nrounds: 48"
          },
          {
            "name": "benchmarks/test_spawn_capture.py::test_spawn_capture_processkit",
            "value": 69.3291079794131,
            "unit": "iter/sec",
            "range": "stddev: 0.00019952390546999315",
            "extra": "mean: 14.423955956521821 msec\nrounds: 69"
          },
          {
            "name": "benchmarks/test_spawn_capture.py::test_spawn_capture_subprocess",
            "value": 70.09513596418005,
            "unit": "iter/sec",
            "range": "stddev: 0.00012993680346511606",
            "extra": "mean: 14.266325134329138 msec\nrounds: 67"
          },
          {
            "name": "benchmarks/test_spawn_capture.py::test_spawn_capture_asyncio_subprocess",
            "value": 68.4810760271222,
            "unit": "iter/sec",
            "range": "stddev: 0.0002475552346855422",
            "extra": "mean: 14.602574287879854 msec\nrounds: 66"
          },
          {
            "name": "benchmarks/test_streaming_throughput.py::test_stdout_lines_throughput",
            "value": 2.5015828828230537,
            "unit": "iter/sec",
            "range": "stddev: 0.05547901944516218",
            "extra": "mean: 399.7468990000016 msec\nrounds: 5"
          },
          {
            "name": "benchmarks/test_supervisor.py::test_live_supervisor_session_restarts",
            "value": 8.64766943122887,
            "unit": "iter/sec",
            "range": "stddev: 0.00168308195334093",
            "extra": "mean: 115.63809277777813 msec\nrounds: 9"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "dependabot[bot]",
            "username": "dependabot[bot]",
            "email": "49699333+dependabot[bot]@users.noreply.github.com"
          },
          "committer": {
            "name": "Zhelezniakou Anton",
            "username": "ZelAnton",
            "email": "github@zelanton.net"
          },
          "id": "e56827e7c1d0bcfb445cda9595a4cc2f42a7f5a5",
          "message": "Update: Bump the python-dependencies group with 4 updates\n\nBumps the python-dependencies group with 4 updates: [maturin](https://github.com/pyo3/maturin), [ruff](https://github.com/astral-sh/ruff), [hypothesis](https://github.com/HypothesisWorks/hypothesis) and [pytest-benchmark](https://github.com/ionelmc/pytest-benchmark).\n\n\nUpdates `maturin` from 1.14.1 to 1.15.0\n- [Release notes](https://github.com/pyo3/maturin/releases)\n- [Changelog](https://github.com/PyO3/maturin/blob/main/Changelog.md)\n- [Commits](https://github.com/pyo3/maturin/compare/v1.14.1...v1.15.0)\n\nUpdates `ruff` from 0.16.4 to 0.16.5\n- [Release notes](https://github.com/astral-sh/ruff/releases)\n- [Changelog](https://github.com/astral-sh/ruff/blob/main/CHANGELOG.md)\n- [Commits](https://github.com/astral-sh/ruff/compare/0.16.4...0.16.5)\n\nUpdates `hypothesis` from 6.165.10 to 6.167.0\n- [Release notes](https://github.com/HypothesisWorks/hypothesis/releases)\n- [Commits](https://github.com/HypothesisWorks/hypothesis/compare/v6.165.10...v6.167.0)\n\nUpdates `pytest-benchmark` from 5.2.3 to 5.3.0\n- [Release notes](https://github.com/ionelmc/pytest-benchmark/releases)\n- [Changelog](https://github.com/ionelmc/pytest-benchmark/blob/master/CHANGELOG.rst)\n- [Commits](https://github.com/ionelmc/pytest-benchmark/compare/v5.2.3...v5.3.0)\n\n---\nupdated-dependencies:\n- dependency-name: maturin\n  dependency-version: 1.15.0\n  dependency-type: direct:development\n  update-type: version-update:semver-minor\n  dependency-group: python-dependencies\n- dependency-name: ruff\n  dependency-version: 0.16.5\n  dependency-type: direct:development\n  update-type: version-update:semver-patch\n  dependency-group: python-dependencies\n- dependency-name: hypothesis\n  dependency-version: 6.167.0\n  dependency-type: direct:development\n  update-type: version-update:semver-minor\n  dependency-group: python-dependencies\n- dependency-name: pytest-benchmark\n  dependency-version: 5.3.0\n  dependency-type: direct:development\n  update-type: version-update:semver-minor\n  dependency-group: python-dependencies\n...\n\nSigned-off-by: dependabot[bot] <support@github.com>",
          "timestamp": "2026-09-02T05:35:51Z",
          "url": "https://github.com/ZelAnton/processkit-py/commit/e56827e7c1d0bcfb445cda9595a4cc2f42a7f5a5"
        },
        "date": 1788594015464,
        "tool": "pytest",
        "benches": [
          {
            "name": "benchmarks/test_aoutput_as_completed.py::test_aoutput_as_completed_throughput",
            "value": 15.156526185245696,
            "unit": "iter/sec",
            "range": "stddev: 0.003131771323173989",
            "extra": "mean: 65.97817915383949 msec\nrounds: 13"
          },
          {
            "name": "benchmarks/test_lifecycle_events.py::test_lifecycle_events_throughput",
            "value": 28.344379846767513,
            "unit": "iter/sec",
            "range": "stddev: 0.0022414064024999084",
            "extra": "mean: 35.28036264706082 msec\nrounds: 34"
          },
          {
            "name": "benchmarks/test_output_all.py::test_output_all_concurrency[1]",
            "value": 87.45987906664246,
            "unit": "iter/sec",
            "range": "stddev: 0.000263077302226143",
            "extra": "mean: 11.433814117648419 msec\nrounds: 85"
          },
          {
            "name": "benchmarks/test_output_all.py::test_output_all_concurrency[10]",
            "value": 23.11921790767942,
            "unit": "iter/sec",
            "range": "stddev: 0.0010466530379164844",
            "extra": "mean: 43.25405833334154 msec\nrounds: 24"
          },
          {
            "name": "benchmarks/test_output_all.py::test_output_all_concurrency[50]",
            "value": 4.670275356053564,
            "unit": "iter/sec",
            "range": "stddev: 0.0024751385509294566",
            "extra": "mean: 214.12013720000687 msec\nrounds: 5"
          },
          {
            "name": "benchmarks/test_output_all.py::test_aoutput_all_concurrency[1]",
            "value": 86.17477881424504,
            "unit": "iter/sec",
            "range": "stddev: 0.0002973844846504606",
            "extra": "mean: 11.604323373496097 msec\nrounds: 83"
          },
          {
            "name": "benchmarks/test_output_all.py::test_aoutput_all_concurrency[10]",
            "value": 23.07669826820143,
            "unit": "iter/sec",
            "range": "stddev: 0.0012760669902341802",
            "extra": "mean: 43.33375547826751 msec\nrounds: 23"
          },
          {
            "name": "benchmarks/test_output_all.py::test_aoutput_all_concurrency[50]",
            "value": 4.667753589187093,
            "unit": "iter/sec",
            "range": "stddev: 0.002351568174028428",
            "extra": "mean: 214.23581620000505 msec\nrounds: 5"
          },
          {
            "name": "benchmarks/test_process_group.py::test_process_group_start_exit",
            "value": 88.43062708750773,
            "unit": "iter/sec",
            "range": "stddev: 0.0002936514608612117",
            "extra": "mean: 11.308299318181204 msec\nrounds: 88"
          },
          {
            "name": "benchmarks/test_pty.py::test_pty_output_relay",
            "value": 63.590296705741935,
            "unit": "iter/sec",
            "range": "stddev: 0.000604104911542732",
            "extra": "mean: 15.725669666669509 msec\nrounds: 63"
          },
          {
            "name": "benchmarks/test_spawn_capture.py::test_spawn_capture_processkit",
            "value": 87.68579811022241,
            "unit": "iter/sec",
            "range": "stddev: 0.00017402620455410402",
            "extra": "mean: 11.404355340906912 msec\nrounds: 88"
          },
          {
            "name": "benchmarks/test_spawn_capture.py::test_spawn_capture_subprocess",
            "value": 89.59611547965552,
            "unit": "iter/sec",
            "range": "stddev: 0.00018600937602134004",
            "extra": "mean: 11.161198168541901 msec\nrounds: 89"
          },
          {
            "name": "benchmarks/test_spawn_capture.py::test_spawn_capture_asyncio_subprocess",
            "value": 88.45992850648614,
            "unit": "iter/sec",
            "range": "stddev: 0.00021899841160353596",
            "extra": "mean: 11.304553563217917 msec\nrounds: 87"
          },
          {
            "name": "benchmarks/test_streaming_throughput.py::test_stdout_lines_throughput",
            "value": 4.061035709816043,
            "unit": "iter/sec",
            "range": "stddev: 0.005021831541558225",
            "extra": "mean: 246.24260199999526 msec\nrounds: 5"
          },
          {
            "name": "benchmarks/test_supervisor.py::test_live_supervisor_session_restarts",
            "value": 10.658728138970032,
            "unit": "iter/sec",
            "range": "stddev: 0.0004858139965382157",
            "extra": "mean: 93.81982418182133 msec\nrounds: 11"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "dependabot[bot]",
            "username": "dependabot[bot]",
            "email": "49699333+dependabot[bot]@users.noreply.github.com"
          },
          "committer": {
            "name": "Zhelezniakou Anton",
            "username": "ZelAnton",
            "email": "github@zelanton.net"
          },
          "id": "e56827e7c1d0bcfb445cda9595a4cc2f42a7f5a5",
          "message": "Update: Bump the python-dependencies group with 4 updates\n\nBumps the python-dependencies group with 4 updates: [maturin](https://github.com/pyo3/maturin), [ruff](https://github.com/astral-sh/ruff), [hypothesis](https://github.com/HypothesisWorks/hypothesis) and [pytest-benchmark](https://github.com/ionelmc/pytest-benchmark).\n\n\nUpdates `maturin` from 1.14.1 to 1.15.0\n- [Release notes](https://github.com/pyo3/maturin/releases)\n- [Changelog](https://github.com/PyO3/maturin/blob/main/Changelog.md)\n- [Commits](https://github.com/pyo3/maturin/compare/v1.14.1...v1.15.0)\n\nUpdates `ruff` from 0.16.4 to 0.16.5\n- [Release notes](https://github.com/astral-sh/ruff/releases)\n- [Changelog](https://github.com/astral-sh/ruff/blob/main/CHANGELOG.md)\n- [Commits](https://github.com/astral-sh/ruff/compare/0.16.4...0.16.5)\n\nUpdates `hypothesis` from 6.165.10 to 6.167.0\n- [Release notes](https://github.com/HypothesisWorks/hypothesis/releases)\n- [Commits](https://github.com/HypothesisWorks/hypothesis/compare/v6.165.10...v6.167.0)\n\nUpdates `pytest-benchmark` from 5.2.3 to 5.3.0\n- [Release notes](https://github.com/ionelmc/pytest-benchmark/releases)\n- [Changelog](https://github.com/ionelmc/pytest-benchmark/blob/master/CHANGELOG.rst)\n- [Commits](https://github.com/ionelmc/pytest-benchmark/compare/v5.2.3...v5.3.0)\n\n---\nupdated-dependencies:\n- dependency-name: maturin\n  dependency-version: 1.15.0\n  dependency-type: direct:development\n  update-type: version-update:semver-minor\n  dependency-group: python-dependencies\n- dependency-name: ruff\n  dependency-version: 0.16.5\n  dependency-type: direct:development\n  update-type: version-update:semver-patch\n  dependency-group: python-dependencies\n- dependency-name: hypothesis\n  dependency-version: 6.167.0\n  dependency-type: direct:development\n  update-type: version-update:semver-minor\n  dependency-group: python-dependencies\n- dependency-name: pytest-benchmark\n  dependency-version: 5.3.0\n  dependency-type: direct:development\n  update-type: version-update:semver-minor\n  dependency-group: python-dependencies\n...\n\nSigned-off-by: dependabot[bot] <support@github.com>",
          "timestamp": "2026-09-02T05:35:51Z",
          "url": "https://github.com/ZelAnton/processkit-py/commit/e56827e7c1d0bcfb445cda9595a4cc2f42a7f5a5"
        },
        "date": 1788681258596,
        "tool": "pytest",
        "benches": [
          {
            "name": "benchmarks/test_aoutput_as_completed.py::test_aoutput_as_completed_throughput",
            "value": 11.1072343777794,
            "unit": "iter/sec",
            "range": "stddev: 0.005989708969952656",
            "extra": "mean: 90.03141249999658 msec\nrounds: 10"
          },
          {
            "name": "benchmarks/test_lifecycle_events.py::test_lifecycle_events_throughput",
            "value": 19.23482096747446,
            "unit": "iter/sec",
            "range": "stddev: 0.006196845521139415",
            "extra": "mean: 51.989046411763944 msec\nrounds: 17"
          },
          {
            "name": "benchmarks/test_output_all.py::test_output_all_concurrency[1]",
            "value": 65.95235060398961,
            "unit": "iter/sec",
            "range": "stddev: 0.00037819473905834956",
            "extra": "mean: 15.162461850745734 msec\nrounds: 67"
          },
          {
            "name": "benchmarks/test_output_all.py::test_output_all_concurrency[10]",
            "value": 17.784362659576033,
            "unit": "iter/sec",
            "range": "stddev: 0.0009957998494291855",
            "extra": "mean: 56.22917273684517 msec\nrounds: 19"
          },
          {
            "name": "benchmarks/test_output_all.py::test_output_all_concurrency[50]",
            "value": 3.3771039551824065,
            "unit": "iter/sec",
            "range": "stddev: 0.0022053632337984495",
            "extra": "mean: 296.11170200000174 msec\nrounds: 5"
          },
          {
            "name": "benchmarks/test_output_all.py::test_aoutput_all_concurrency[1]",
            "value": 64.11672141372586,
            "unit": "iter/sec",
            "range": "stddev: 0.0004039652568987155",
            "extra": "mean: 15.59655543750127 msec\nrounds: 64"
          },
          {
            "name": "benchmarks/test_output_all.py::test_aoutput_all_concurrency[10]",
            "value": 17.08215891522958,
            "unit": "iter/sec",
            "range": "stddev: 0.0010335201515712772",
            "extra": "mean: 58.54060982353062 msec\nrounds: 17"
          },
          {
            "name": "benchmarks/test_output_all.py::test_aoutput_all_concurrency[50]",
            "value": 3.4018746461594795,
            "unit": "iter/sec",
            "range": "stddev: 0.0023878043972965753",
            "extra": "mean: 293.9555698000049 msec\nrounds: 5"
          },
          {
            "name": "benchmarks/test_process_group.py::test_process_group_start_exit",
            "value": 65.10855966848212,
            "unit": "iter/sec",
            "range": "stddev: 0.0009938929695314752",
            "extra": "mean: 15.358963630769459 msec\nrounds: 65"
          },
          {
            "name": "benchmarks/test_pty.py::test_pty_output_relay",
            "value": 46.86230749961343,
            "unit": "iter/sec",
            "range": "stddev: 0.00042672826084449403",
            "extra": "mean: 21.339111395832333 msec\nrounds: 48"
          },
          {
            "name": "benchmarks/test_spawn_capture.py::test_spawn_capture_processkit",
            "value": 65.18625113453203,
            "unit": "iter/sec",
            "range": "stddev: 0.00035992735761069714",
            "extra": "mean: 15.340658230770014 msec\nrounds: 65"
          },
          {
            "name": "benchmarks/test_spawn_capture.py::test_spawn_capture_subprocess",
            "value": 66.67606241854224,
            "unit": "iter/sec",
            "range": "stddev: 0.0004926798302547782",
            "extra": "mean: 14.997886253731528 msec\nrounds: 67"
          },
          {
            "name": "benchmarks/test_spawn_capture.py::test_spawn_capture_asyncio_subprocess",
            "value": 63.355060514409296,
            "unit": "iter/sec",
            "range": "stddev: 0.00024749672321129374",
            "extra": "mean: 15.784058793102451 msec\nrounds: 58"
          },
          {
            "name": "benchmarks/test_streaming_throughput.py::test_stdout_lines_throughput",
            "value": 2.3616659941799125,
            "unit": "iter/sec",
            "range": "stddev: 0.020165155189067616",
            "extra": "mean: 423.42990180000015 msec\nrounds: 5"
          },
          {
            "name": "benchmarks/test_supervisor.py::test_live_supervisor_session_restarts",
            "value": 8.119563883753255,
            "unit": "iter/sec",
            "range": "stddev: 0.0025214512623106763",
            "extra": "mean: 123.15932411110629 msec\nrounds: 9"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "dependabot[bot]",
            "username": "dependabot[bot]",
            "email": "49699333+dependabot[bot]@users.noreply.github.com"
          },
          "committer": {
            "name": "Zhelezniakou Anton",
            "username": "ZelAnton",
            "email": "github@zelanton.net"
          },
          "id": "e56827e7c1d0bcfb445cda9595a4cc2f42a7f5a5",
          "message": "Update: Bump the python-dependencies group with 4 updates\n\nBumps the python-dependencies group with 4 updates: [maturin](https://github.com/pyo3/maturin), [ruff](https://github.com/astral-sh/ruff), [hypothesis](https://github.com/HypothesisWorks/hypothesis) and [pytest-benchmark](https://github.com/ionelmc/pytest-benchmark).\n\n\nUpdates `maturin` from 1.14.1 to 1.15.0\n- [Release notes](https://github.com/pyo3/maturin/releases)\n- [Changelog](https://github.com/PyO3/maturin/blob/main/Changelog.md)\n- [Commits](https://github.com/pyo3/maturin/compare/v1.14.1...v1.15.0)\n\nUpdates `ruff` from 0.16.4 to 0.16.5\n- [Release notes](https://github.com/astral-sh/ruff/releases)\n- [Changelog](https://github.com/astral-sh/ruff/blob/main/CHANGELOG.md)\n- [Commits](https://github.com/astral-sh/ruff/compare/0.16.4...0.16.5)\n\nUpdates `hypothesis` from 6.165.10 to 6.167.0\n- [Release notes](https://github.com/HypothesisWorks/hypothesis/releases)\n- [Commits](https://github.com/HypothesisWorks/hypothesis/compare/v6.165.10...v6.167.0)\n\nUpdates `pytest-benchmark` from 5.2.3 to 5.3.0\n- [Release notes](https://github.com/ionelmc/pytest-benchmark/releases)\n- [Changelog](https://github.com/ionelmc/pytest-benchmark/blob/master/CHANGELOG.rst)\n- [Commits](https://github.com/ionelmc/pytest-benchmark/compare/v5.2.3...v5.3.0)\n\n---\nupdated-dependencies:\n- dependency-name: maturin\n  dependency-version: 1.15.0\n  dependency-type: direct:development\n  update-type: version-update:semver-minor\n  dependency-group: python-dependencies\n- dependency-name: ruff\n  dependency-version: 0.16.5\n  dependency-type: direct:development\n  update-type: version-update:semver-patch\n  dependency-group: python-dependencies\n- dependency-name: hypothesis\n  dependency-version: 6.167.0\n  dependency-type: direct:development\n  update-type: version-update:semver-minor\n  dependency-group: python-dependencies\n- dependency-name: pytest-benchmark\n  dependency-version: 5.3.0\n  dependency-type: direct:development\n  update-type: version-update:semver-minor\n  dependency-group: python-dependencies\n...\n\nSigned-off-by: dependabot[bot] <support@github.com>",
          "timestamp": "2026-09-02T05:35:51Z",
          "url": "https://github.com/ZelAnton/processkit-py/commit/e56827e7c1d0bcfb445cda9595a4cc2f42a7f5a5"
        },
        "date": 1788769014287,
        "tool": "pytest",
        "benches": [
          {
            "name": "benchmarks/test_aoutput_as_completed.py::test_aoutput_as_completed_throughput",
            "value": 11.683196866105765,
            "unit": "iter/sec",
            "range": "stddev: 0.0024259894691879198",
            "extra": "mean: 85.5930111818204 msec\nrounds: 11"
          },
          {
            "name": "benchmarks/test_lifecycle_events.py::test_lifecycle_events_throughput",
            "value": 18.71571701746139,
            "unit": "iter/sec",
            "range": "stddev: 0.0052571748170204494",
            "extra": "mean: 53.431027999997 msec\nrounds: 23"
          },
          {
            "name": "benchmarks/test_output_all.py::test_output_all_concurrency[1]",
            "value": 68.48296629561347,
            "unit": "iter/sec",
            "range": "stddev: 0.0003831265221415834",
            "extra": "mean: 14.602171227271342 msec\nrounds: 66"
          },
          {
            "name": "benchmarks/test_output_all.py::test_output_all_concurrency[10]",
            "value": 18.272388501503336,
            "unit": "iter/sec",
            "range": "stddev: 0.0010268135556056898",
            "extra": "mean: 54.72738278948734 msec\nrounds: 19"
          },
          {
            "name": "benchmarks/test_output_all.py::test_output_all_concurrency[50]",
            "value": 3.494640740573286,
            "unit": "iter/sec",
            "range": "stddev: 0.0012160619949562654",
            "extra": "mean: 286.1524472000383 msec\nrounds: 5"
          },
          {
            "name": "benchmarks/test_output_all.py::test_aoutput_all_concurrency[1]",
            "value": 67.8680013321476,
            "unit": "iter/sec",
            "range": "stddev: 0.00021859465555656738",
            "extra": "mean: 14.734484298513175 msec\nrounds: 67"
          },
          {
            "name": "benchmarks/test_output_all.py::test_aoutput_all_concurrency[10]",
            "value": 17.858629588055283,
            "unit": "iter/sec",
            "range": "stddev: 0.0011651738969769788",
            "extra": "mean: 55.99533800000245 msec\nrounds: 19"
          },
          {
            "name": "benchmarks/test_output_all.py::test_aoutput_all_concurrency[50]",
            "value": 3.478151018062854,
            "unit": "iter/sec",
            "range": "stddev: 0.001427826678874812",
            "extra": "mean: 287.5090802000159 msec\nrounds: 5"
          },
          {
            "name": "benchmarks/test_process_group.py::test_process_group_start_exit",
            "value": 68.9036602033113,
            "unit": "iter/sec",
            "range": "stddev: 0.0002865851553571524",
            "extra": "mean: 14.513017117658766 msec\nrounds: 68"
          },
          {
            "name": "benchmarks/test_pty.py::test_pty_output_relay",
            "value": 47.98993761385431,
            "unit": "iter/sec",
            "range": "stddev: 0.0004745696638894167",
            "extra": "mean: 20.837701604165204 msec\nrounds: 48"
          },
          {
            "name": "benchmarks/test_spawn_capture.py::test_spawn_capture_processkit",
            "value": 68.33094276700871,
            "unit": "iter/sec",
            "range": "stddev: 0.00027774409442599596",
            "extra": "mean: 14.634658318849015 msec\nrounds: 69"
          },
          {
            "name": "benchmarks/test_spawn_capture.py::test_spawn_capture_subprocess",
            "value": 70.12280813633902,
            "unit": "iter/sec",
            "range": "stddev: 0.00012260937462110934",
            "extra": "mean: 14.260695294114733 msec\nrounds: 68"
          },
          {
            "name": "benchmarks/test_spawn_capture.py::test_spawn_capture_asyncio_subprocess",
            "value": 68.7278797842334,
            "unit": "iter/sec",
            "range": "stddev: 0.00014826967255264238",
            "extra": "mean: 14.550136031250105 msec\nrounds: 64"
          },
          {
            "name": "benchmarks/test_streaming_throughput.py::test_stdout_lines_throughput",
            "value": 2.734311703675113,
            "unit": "iter/sec",
            "range": "stddev: 0.04333684373790922",
            "extra": "mean: 365.7227515999466 msec\nrounds: 5"
          },
          {
            "name": "benchmarks/test_supervisor.py::test_live_supervisor_session_restarts",
            "value": 8.625931833897637,
            "unit": "iter/sec",
            "range": "stddev: 0.000999006157631666",
            "extra": "mean: 115.92950411111109 msec\nrounds: 9"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "dependabot[bot]",
            "username": "dependabot[bot]",
            "email": "49699333+dependabot[bot]@users.noreply.github.com"
          },
          "committer": {
            "name": "Zhelezniakou Anton",
            "username": "ZelAnton",
            "email": "github@zelanton.net"
          },
          "id": "e56827e7c1d0bcfb445cda9595a4cc2f42a7f5a5",
          "message": "Update: Bump the python-dependencies group with 4 updates\n\nBumps the python-dependencies group with 4 updates: [maturin](https://github.com/pyo3/maturin), [ruff](https://github.com/astral-sh/ruff), [hypothesis](https://github.com/HypothesisWorks/hypothesis) and [pytest-benchmark](https://github.com/ionelmc/pytest-benchmark).\n\n\nUpdates `maturin` from 1.14.1 to 1.15.0\n- [Release notes](https://github.com/pyo3/maturin/releases)\n- [Changelog](https://github.com/PyO3/maturin/blob/main/Changelog.md)\n- [Commits](https://github.com/pyo3/maturin/compare/v1.14.1...v1.15.0)\n\nUpdates `ruff` from 0.16.4 to 0.16.5\n- [Release notes](https://github.com/astral-sh/ruff/releases)\n- [Changelog](https://github.com/astral-sh/ruff/blob/main/CHANGELOG.md)\n- [Commits](https://github.com/astral-sh/ruff/compare/0.16.4...0.16.5)\n\nUpdates `hypothesis` from 6.165.10 to 6.167.0\n- [Release notes](https://github.com/HypothesisWorks/hypothesis/releases)\n- [Commits](https://github.com/HypothesisWorks/hypothesis/compare/v6.165.10...v6.167.0)\n\nUpdates `pytest-benchmark` from 5.2.3 to 5.3.0\n- [Release notes](https://github.com/ionelmc/pytest-benchmark/releases)\n- [Changelog](https://github.com/ionelmc/pytest-benchmark/blob/master/CHANGELOG.rst)\n- [Commits](https://github.com/ionelmc/pytest-benchmark/compare/v5.2.3...v5.3.0)\n\n---\nupdated-dependencies:\n- dependency-name: maturin\n  dependency-version: 1.15.0\n  dependency-type: direct:development\n  update-type: version-update:semver-minor\n  dependency-group: python-dependencies\n- dependency-name: ruff\n  dependency-version: 0.16.5\n  dependency-type: direct:development\n  update-type: version-update:semver-patch\n  dependency-group: python-dependencies\n- dependency-name: hypothesis\n  dependency-version: 6.167.0\n  dependency-type: direct:development\n  update-type: version-update:semver-minor\n  dependency-group: python-dependencies\n- dependency-name: pytest-benchmark\n  dependency-version: 5.3.0\n  dependency-type: direct:development\n  update-type: version-update:semver-minor\n  dependency-group: python-dependencies\n...\n\nSigned-off-by: dependabot[bot] <support@github.com>",
          "timestamp": "2026-09-02T05:35:51Z",
          "url": "https://github.com/ZelAnton/processkit-py/commit/e56827e7c1d0bcfb445cda9595a4cc2f42a7f5a5"
        },
        "date": 1788854655566,
        "tool": "pytest",
        "benches": [
          {
            "name": "benchmarks/test_aoutput_as_completed.py::test_aoutput_as_completed_throughput",
            "value": 11.313224218700048,
            "unit": "iter/sec",
            "range": "stddev: 0.003563565660789667",
            "extra": "mean: 88.39213124999883 msec\nrounds: 12"
          },
          {
            "name": "benchmarks/test_lifecycle_events.py::test_lifecycle_events_throughput",
            "value": 18.57280798847066,
            "unit": "iter/sec",
            "range": "stddev: 0.00478506921856139",
            "extra": "mean: 53.842154650000396 msec\nrounds: 20"
          },
          {
            "name": "benchmarks/test_output_all.py::test_output_all_concurrency[1]",
            "value": 66.4716357986511,
            "unit": "iter/sec",
            "range": "stddev: 0.00041263994282673527",
            "extra": "mean: 15.04401069696998 msec\nrounds: 66"
          },
          {
            "name": "benchmarks/test_output_all.py::test_output_all_concurrency[10]",
            "value": 17.481468846073426,
            "unit": "iter/sec",
            "range": "stddev: 0.0013759888266281005",
            "extra": "mean: 57.20343117647196 msec\nrounds: 17"
          },
          {
            "name": "benchmarks/test_output_all.py::test_output_all_concurrency[50]",
            "value": 3.3294070723335807,
            "unit": "iter/sec",
            "range": "stddev: 0.0018450696336555865",
            "extra": "mean: 300.35378019999825 msec\nrounds: 5"
          },
          {
            "name": "benchmarks/test_output_all.py::test_aoutput_all_concurrency[1]",
            "value": 66.29690070077287,
            "unit": "iter/sec",
            "range": "stddev: 0.00036953139910843335",
            "extra": "mean: 15.08366136923113 msec\nrounds: 65"
          },
          {
            "name": "benchmarks/test_output_all.py::test_aoutput_all_concurrency[10]",
            "value": 17.344192059190082,
            "unit": "iter/sec",
            "range": "stddev: 0.001164947121582961",
            "extra": "mean: 57.65618811111671 msec\nrounds: 18"
          },
          {
            "name": "benchmarks/test_output_all.py::test_aoutput_all_concurrency[50]",
            "value": 3.331842105204697,
            "unit": "iter/sec",
            "range": "stddev: 0.005184420362227587",
            "extra": "mean: 300.13427060000595 msec\nrounds: 5"
          },
          {
            "name": "benchmarks/test_process_group.py::test_process_group_start_exit",
            "value": 69.84553882179499,
            "unit": "iter/sec",
            "range": "stddev: 0.0001491610231141727",
            "extra": "mean: 14.317306686564704 msec\nrounds: 67"
          },
          {
            "name": "benchmarks/test_pty.py::test_pty_output_relay",
            "value": 48.89948704224395,
            "unit": "iter/sec",
            "range": "stddev: 0.0003907509042547268",
            "extra": "mean: 20.45011227083234 msec\nrounds: 48"
          },
          {
            "name": "benchmarks/test_spawn_capture.py::test_spawn_capture_processkit",
            "value": 69.77182844204415,
            "unit": "iter/sec",
            "range": "stddev: 0.00015637701366415037",
            "extra": "mean: 14.332432191176531 msec\nrounds: 68"
          },
          {
            "name": "benchmarks/test_spawn_capture.py::test_spawn_capture_subprocess",
            "value": 69.96642353314736,
            "unit": "iter/sec",
            "range": "stddev: 0.0004083532678111686",
            "extra": "mean: 14.292569914285227 msec\nrounds: 70"
          },
          {
            "name": "benchmarks/test_spawn_capture.py::test_spawn_capture_asyncio_subprocess",
            "value": 68.85902982457883,
            "unit": "iter/sec",
            "range": "stddev: 0.00012736248760960824",
            "extra": "mean: 14.522423602939812 msec\nrounds: 68"
          },
          {
            "name": "benchmarks/test_streaming_throughput.py::test_stdout_lines_throughput",
            "value": 2.4385869767344825,
            "unit": "iter/sec",
            "range": "stddev: 0.01751917866748351",
            "extra": "mean: 410.0735423999936 msec\nrounds: 5"
          },
          {
            "name": "benchmarks/test_supervisor.py::test_live_supervisor_session_restarts",
            "value": 8.722740040523368,
            "unit": "iter/sec",
            "range": "stddev: 0.001139446862216268",
            "extra": "mean: 114.64287544444574 msec\nrounds: 9"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "dependabot[bot]",
            "username": "dependabot[bot]",
            "email": "49699333+dependabot[bot]@users.noreply.github.com"
          },
          "committer": {
            "name": "Zhelezniakou Anton",
            "username": "ZelAnton",
            "email": "github@zelanton.net"
          },
          "id": "e56827e7c1d0bcfb445cda9595a4cc2f42a7f5a5",
          "message": "Update: Bump the python-dependencies group with 4 updates\n\nBumps the python-dependencies group with 4 updates: [maturin](https://github.com/pyo3/maturin), [ruff](https://github.com/astral-sh/ruff), [hypothesis](https://github.com/HypothesisWorks/hypothesis) and [pytest-benchmark](https://github.com/ionelmc/pytest-benchmark).\n\n\nUpdates `maturin` from 1.14.1 to 1.15.0\n- [Release notes](https://github.com/pyo3/maturin/releases)\n- [Changelog](https://github.com/PyO3/maturin/blob/main/Changelog.md)\n- [Commits](https://github.com/pyo3/maturin/compare/v1.14.1...v1.15.0)\n\nUpdates `ruff` from 0.16.4 to 0.16.5\n- [Release notes](https://github.com/astral-sh/ruff/releases)\n- [Changelog](https://github.com/astral-sh/ruff/blob/main/CHANGELOG.md)\n- [Commits](https://github.com/astral-sh/ruff/compare/0.16.4...0.16.5)\n\nUpdates `hypothesis` from 6.165.10 to 6.167.0\n- [Release notes](https://github.com/HypothesisWorks/hypothesis/releases)\n- [Commits](https://github.com/HypothesisWorks/hypothesis/compare/v6.165.10...v6.167.0)\n\nUpdates `pytest-benchmark` from 5.2.3 to 5.3.0\n- [Release notes](https://github.com/ionelmc/pytest-benchmark/releases)\n- [Changelog](https://github.com/ionelmc/pytest-benchmark/blob/master/CHANGELOG.rst)\n- [Commits](https://github.com/ionelmc/pytest-benchmark/compare/v5.2.3...v5.3.0)\n\n---\nupdated-dependencies:\n- dependency-name: maturin\n  dependency-version: 1.15.0\n  dependency-type: direct:development\n  update-type: version-update:semver-minor\n  dependency-group: python-dependencies\n- dependency-name: ruff\n  dependency-version: 0.16.5\n  dependency-type: direct:development\n  update-type: version-update:semver-patch\n  dependency-group: python-dependencies\n- dependency-name: hypothesis\n  dependency-version: 6.167.0\n  dependency-type: direct:development\n  update-type: version-update:semver-minor\n  dependency-group: python-dependencies\n- dependency-name: pytest-benchmark\n  dependency-version: 5.3.0\n  dependency-type: direct:development\n  update-type: version-update:semver-minor\n  dependency-group: python-dependencies\n...\n\nSigned-off-by: dependabot[bot] <support@github.com>",
          "timestamp": "2026-09-02T05:35:51Z",
          "url": "https://github.com/ZelAnton/processkit-py/commit/e56827e7c1d0bcfb445cda9595a4cc2f42a7f5a5"
        },
        "date": 1788941304478,
        "tool": "pytest",
        "benches": [
          {
            "name": "benchmarks/test_aoutput_as_completed.py::test_aoutput_as_completed_throughput",
            "value": 10.861430252982293,
            "unit": "iter/sec",
            "range": "stddev: 0.0058630929842493655",
            "extra": "mean: 92.06890590909272 msec\nrounds: 11"
          },
          {
            "name": "benchmarks/test_lifecycle_events.py::test_lifecycle_events_throughput",
            "value": 18.576668402349014,
            "unit": "iter/sec",
            "range": "stddev: 0.005644772055404572",
            "extra": "mean: 53.830965722225535 msec\nrounds: 18"
          },
          {
            "name": "benchmarks/test_output_all.py::test_output_all_concurrency[1]",
            "value": 65.14395152116258,
            "unit": "iter/sec",
            "range": "stddev: 0.00036501244097381",
            "extra": "mean: 15.350619307690312 msec\nrounds: 65"
          },
          {
            "name": "benchmarks/test_output_all.py::test_output_all_concurrency[10]",
            "value": 17.474106185050513,
            "unit": "iter/sec",
            "range": "stddev: 0.0014853698106822636",
            "extra": "mean: 57.22753366667317 msec\nrounds: 18"
          },
          {
            "name": "benchmarks/test_output_all.py::test_output_all_concurrency[50]",
            "value": 3.349843187341704,
            "unit": "iter/sec",
            "range": "stddev: 0.004070041582984871",
            "extra": "mean: 298.5214364000001 msec\nrounds: 5"
          },
          {
            "name": "benchmarks/test_output_all.py::test_aoutput_all_concurrency[1]",
            "value": 65.07595899615765,
            "unit": "iter/sec",
            "range": "stddev: 0.0003645269794487553",
            "extra": "mean: 15.36665790909119 msec\nrounds: 66"
          },
          {
            "name": "benchmarks/test_output_all.py::test_aoutput_all_concurrency[10]",
            "value": 17.470501676666633,
            "unit": "iter/sec",
            "range": "stddev: 0.0011330763983719001",
            "extra": "mean: 57.239340833330886 msec\nrounds: 18"
          },
          {
            "name": "benchmarks/test_output_all.py::test_aoutput_all_concurrency[50]",
            "value": 3.3694592149368403,
            "unit": "iter/sec",
            "range": "stddev: 0.0030181554955872074",
            "extra": "mean: 296.7835300000047 msec\nrounds: 5"
          },
          {
            "name": "benchmarks/test_process_group.py::test_process_group_start_exit",
            "value": 67.3421273005175,
            "unit": "iter/sec",
            "range": "stddev: 0.0002967619053639195",
            "extra": "mean: 14.849545746267438 msec\nrounds: 67"
          },
          {
            "name": "benchmarks/test_pty.py::test_pty_output_relay",
            "value": 46.45694726973984,
            "unit": "iter/sec",
            "range": "stddev: 0.0006130905838589518",
            "extra": "mean: 21.525305875002232 msec\nrounds: 48"
          },
          {
            "name": "benchmarks/test_spawn_capture.py::test_spawn_capture_processkit",
            "value": 66.68503690137594,
            "unit": "iter/sec",
            "range": "stddev: 0.0002648062462434134",
            "extra": "mean: 14.995867835822802 msec\nrounds: 67"
          },
          {
            "name": "benchmarks/test_spawn_capture.py::test_spawn_capture_subprocess",
            "value": 68.01276528706416,
            "unit": "iter/sec",
            "range": "stddev: 0.00035551105601470533",
            "extra": "mean: 14.703122212120926 msec\nrounds: 66"
          },
          {
            "name": "benchmarks/test_spawn_capture.py::test_spawn_capture_asyncio_subprocess",
            "value": 66.50320823553952,
            "unit": "iter/sec",
            "range": "stddev: 0.0005432423950852218",
            "extra": "mean: 15.036868544119303 msec\nrounds: 68"
          },
          {
            "name": "benchmarks/test_streaming_throughput.py::test_stdout_lines_throughput",
            "value": 2.642363259306599,
            "unit": "iter/sec",
            "range": "stddev: 0.03120328434931519",
            "extra": "mean: 378.4491009999954 msec\nrounds: 5"
          },
          {
            "name": "benchmarks/test_supervisor.py::test_live_supervisor_session_restarts",
            "value": 8.485718146958202,
            "unit": "iter/sec",
            "range": "stddev: 0.0017530444357496244",
            "extra": "mean: 117.84506422222624 msec\nrounds: 9"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "dependabot[bot]",
            "username": "dependabot[bot]",
            "email": "49699333+dependabot[bot]@users.noreply.github.com"
          },
          "committer": {
            "name": "Zhelezniakou Anton",
            "username": "ZelAnton",
            "email": "github@zelanton.net"
          },
          "id": "e56827e7c1d0bcfb445cda9595a4cc2f42a7f5a5",
          "message": "Update: Bump the python-dependencies group with 4 updates\n\nBumps the python-dependencies group with 4 updates: [maturin](https://github.com/pyo3/maturin), [ruff](https://github.com/astral-sh/ruff), [hypothesis](https://github.com/HypothesisWorks/hypothesis) and [pytest-benchmark](https://github.com/ionelmc/pytest-benchmark).\n\n\nUpdates `maturin` from 1.14.1 to 1.15.0\n- [Release notes](https://github.com/pyo3/maturin/releases)\n- [Changelog](https://github.com/PyO3/maturin/blob/main/Changelog.md)\n- [Commits](https://github.com/pyo3/maturin/compare/v1.14.1...v1.15.0)\n\nUpdates `ruff` from 0.16.4 to 0.16.5\n- [Release notes](https://github.com/astral-sh/ruff/releases)\n- [Changelog](https://github.com/astral-sh/ruff/blob/main/CHANGELOG.md)\n- [Commits](https://github.com/astral-sh/ruff/compare/0.16.4...0.16.5)\n\nUpdates `hypothesis` from 6.165.10 to 6.167.0\n- [Release notes](https://github.com/HypothesisWorks/hypothesis/releases)\n- [Commits](https://github.com/HypothesisWorks/hypothesis/compare/v6.165.10...v6.167.0)\n\nUpdates `pytest-benchmark` from 5.2.3 to 5.3.0\n- [Release notes](https://github.com/ionelmc/pytest-benchmark/releases)\n- [Changelog](https://github.com/ionelmc/pytest-benchmark/blob/master/CHANGELOG.rst)\n- [Commits](https://github.com/ionelmc/pytest-benchmark/compare/v5.2.3...v5.3.0)\n\n---\nupdated-dependencies:\n- dependency-name: maturin\n  dependency-version: 1.15.0\n  dependency-type: direct:development\n  update-type: version-update:semver-minor\n  dependency-group: python-dependencies\n- dependency-name: ruff\n  dependency-version: 0.16.5\n  dependency-type: direct:development\n  update-type: version-update:semver-patch\n  dependency-group: python-dependencies\n- dependency-name: hypothesis\n  dependency-version: 6.167.0\n  dependency-type: direct:development\n  update-type: version-update:semver-minor\n  dependency-group: python-dependencies\n- dependency-name: pytest-benchmark\n  dependency-version: 5.3.0\n  dependency-type: direct:development\n  update-type: version-update:semver-minor\n  dependency-group: python-dependencies\n...\n\nSigned-off-by: dependabot[bot] <support@github.com>",
          "timestamp": "2026-09-02T05:35:51Z",
          "url": "https://github.com/ZelAnton/processkit-py/commit/e56827e7c1d0bcfb445cda9595a4cc2f42a7f5a5"
        },
        "date": 1789027668580,
        "tool": "pytest",
        "benches": [
          {
            "name": "benchmarks/test_aoutput_as_completed.py::test_aoutput_as_completed_throughput",
            "value": 11.53002031081521,
            "unit": "iter/sec",
            "range": "stddev: 0.0028973935164270702",
            "extra": "mean: 86.73011608331649 msec\nrounds: 12"
          },
          {
            "name": "benchmarks/test_lifecycle_events.py::test_lifecycle_events_throughput",
            "value": 19.154487425938793,
            "unit": "iter/sec",
            "range": "stddev: 0.005938773475719386",
            "extra": "mean: 52.20708744447064 msec\nrounds: 18"
          },
          {
            "name": "benchmarks/test_output_all.py::test_output_all_concurrency[1]",
            "value": 67.10807395466827,
            "unit": "iter/sec",
            "range": "stddev: 0.00025136316655331243",
            "extra": "mean: 14.90133662121645 msec\nrounds: 66"
          },
          {
            "name": "benchmarks/test_output_all.py::test_output_all_concurrency[10]",
            "value": 17.97654218870251,
            "unit": "iter/sec",
            "range": "stddev: 0.0010875464896777452",
            "extra": "mean: 55.62805068421097 msec\nrounds: 19"
          },
          {
            "name": "benchmarks/test_output_all.py::test_output_all_concurrency[50]",
            "value": 3.427785064121111,
            "unit": "iter/sec",
            "range": "stddev: 0.0009627169631569171",
            "extra": "mean: 291.73357760003 msec\nrounds: 5"
          },
          {
            "name": "benchmarks/test_output_all.py::test_aoutput_all_concurrency[1]",
            "value": 65.90837826902005,
            "unit": "iter/sec",
            "range": "stddev: 0.00021202428976720117",
            "extra": "mean: 15.17257784614685 msec\nrounds: 65"
          },
          {
            "name": "benchmarks/test_output_all.py::test_aoutput_all_concurrency[10]",
            "value": 17.441801869448895,
            "unit": "iter/sec",
            "range": "stddev: 0.001113906396001868",
            "extra": "mean: 57.333525944449725 msec\nrounds: 18"
          },
          {
            "name": "benchmarks/test_output_all.py::test_aoutput_all_concurrency[50]",
            "value": 3.414936804361122,
            "unit": "iter/sec",
            "range": "stddev: 0.0007241477167017509",
            "extra": "mean: 292.83118759999525 msec\nrounds: 5"
          },
          {
            "name": "benchmarks/test_process_group.py::test_process_group_start_exit",
            "value": 66.92526402225391,
            "unit": "iter/sec",
            "range": "stddev: 0.00022916426807194777",
            "extra": "mean: 14.94204041791275 msec\nrounds: 67"
          },
          {
            "name": "benchmarks/test_pty.py::test_pty_output_relay",
            "value": 46.35043544944489,
            "unit": "iter/sec",
            "range": "stddev: 0.0005586455862625928",
            "extra": "mean: 21.574770340414926 msec\nrounds: 47"
          },
          {
            "name": "benchmarks/test_spawn_capture.py::test_spawn_capture_processkit",
            "value": 66.48525734392766,
            "unit": "iter/sec",
            "range": "stddev: 0.00016331227555310926",
            "extra": "mean: 15.040928469705829 msec\nrounds: 66"
          },
          {
            "name": "benchmarks/test_spawn_capture.py::test_spawn_capture_subprocess",
            "value": 67.67370991878025,
            "unit": "iter/sec",
            "range": "stddev: 0.0001715025835159061",
            "extra": "mean: 14.77678704477953 msec\nrounds: 67"
          },
          {
            "name": "benchmarks/test_spawn_capture.py::test_spawn_capture_asyncio_subprocess",
            "value": 65.8250850688101,
            "unit": "iter/sec",
            "range": "stddev: 0.00034455123658759106",
            "extra": "mean: 15.191776796864787 msec\nrounds: 64"
          },
          {
            "name": "benchmarks/test_streaming_throughput.py::test_stdout_lines_throughput",
            "value": 2.4172678663247336,
            "unit": "iter/sec",
            "range": "stddev: 0.04877610545910768",
            "extra": "mean: 413.6901887999784 msec\nrounds: 5"
          },
          {
            "name": "benchmarks/test_supervisor.py::test_live_supervisor_session_restarts",
            "value": 8.452722648216247,
            "unit": "iter/sec",
            "range": "stddev: 0.0010788942167487116",
            "extra": "mean: 118.30507655554356 msec\nrounds: 9"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "dependabot[bot]",
            "username": "dependabot[bot]",
            "email": "49699333+dependabot[bot]@users.noreply.github.com"
          },
          "committer": {
            "name": "Zhelezniakou Anton",
            "username": "ZelAnton",
            "email": "github@zelanton.net"
          },
          "id": "e56827e7c1d0bcfb445cda9595a4cc2f42a7f5a5",
          "message": "Update: Bump the python-dependencies group with 4 updates\n\nBumps the python-dependencies group with 4 updates: [maturin](https://github.com/pyo3/maturin), [ruff](https://github.com/astral-sh/ruff), [hypothesis](https://github.com/HypothesisWorks/hypothesis) and [pytest-benchmark](https://github.com/ionelmc/pytest-benchmark).\n\n\nUpdates `maturin` from 1.14.1 to 1.15.0\n- [Release notes](https://github.com/pyo3/maturin/releases)\n- [Changelog](https://github.com/PyO3/maturin/blob/main/Changelog.md)\n- [Commits](https://github.com/pyo3/maturin/compare/v1.14.1...v1.15.0)\n\nUpdates `ruff` from 0.16.4 to 0.16.5\n- [Release notes](https://github.com/astral-sh/ruff/releases)\n- [Changelog](https://github.com/astral-sh/ruff/blob/main/CHANGELOG.md)\n- [Commits](https://github.com/astral-sh/ruff/compare/0.16.4...0.16.5)\n\nUpdates `hypothesis` from 6.165.10 to 6.167.0\n- [Release notes](https://github.com/HypothesisWorks/hypothesis/releases)\n- [Commits](https://github.com/HypothesisWorks/hypothesis/compare/v6.165.10...v6.167.0)\n\nUpdates `pytest-benchmark` from 5.2.3 to 5.3.0\n- [Release notes](https://github.com/ionelmc/pytest-benchmark/releases)\n- [Changelog](https://github.com/ionelmc/pytest-benchmark/blob/master/CHANGELOG.rst)\n- [Commits](https://github.com/ionelmc/pytest-benchmark/compare/v5.2.3...v5.3.0)\n\n---\nupdated-dependencies:\n- dependency-name: maturin\n  dependency-version: 1.15.0\n  dependency-type: direct:development\n  update-type: version-update:semver-minor\n  dependency-group: python-dependencies\n- dependency-name: ruff\n  dependency-version: 0.16.5\n  dependency-type: direct:development\n  update-type: version-update:semver-patch\n  dependency-group: python-dependencies\n- dependency-name: hypothesis\n  dependency-version: 6.167.0\n  dependency-type: direct:development\n  update-type: version-update:semver-minor\n  dependency-group: python-dependencies\n- dependency-name: pytest-benchmark\n  dependency-version: 5.3.0\n  dependency-type: direct:development\n  update-type: version-update:semver-minor\n  dependency-group: python-dependencies\n...\n\nSigned-off-by: dependabot[bot] <support@github.com>",
          "timestamp": "2026-09-02T05:35:51Z",
          "url": "https://github.com/ZelAnton/processkit-py/commit/e56827e7c1d0bcfb445cda9595a4cc2f42a7f5a5"
        },
        "date": 1789113757643,
        "tool": "pytest",
        "benches": [
          {
            "name": "benchmarks/test_aoutput_as_completed.py::test_aoutput_as_completed_throughput",
            "value": 11.686423037136551,
            "unit": "iter/sec",
            "range": "stddev: 0.0032656277365264636",
            "extra": "mean: 85.56938225000484 msec\nrounds: 12"
          },
          {
            "name": "benchmarks/test_lifecycle_events.py::test_lifecycle_events_throughput",
            "value": 23.5110606212381,
            "unit": "iter/sec",
            "range": "stddev: 0.0015629221220567963",
            "extra": "mean: 42.533172625001704 msec\nrounds: 24"
          },
          {
            "name": "benchmarks/test_output_all.py::test_output_all_concurrency[1]",
            "value": 66.66410427357732,
            "unit": "iter/sec",
            "range": "stddev: 0.0001199740022579666",
            "extra": "mean: 15.000576560605726 msec\nrounds: 66"
          },
          {
            "name": "benchmarks/test_output_all.py::test_output_all_concurrency[10]",
            "value": 18.60985080521625,
            "unit": "iter/sec",
            "range": "stddev: 0.0018482639894713765",
            "extra": "mean: 53.73498210526787 msec\nrounds: 19"
          },
          {
            "name": "benchmarks/test_output_all.py::test_output_all_concurrency[50]",
            "value": 3.5651453872099954,
            "unit": "iter/sec",
            "range": "stddev: 0.0012444440037563526",
            "extra": "mean: 280.4934698000011 msec\nrounds: 5"
          },
          {
            "name": "benchmarks/test_output_all.py::test_aoutput_all_concurrency[1]",
            "value": 65.17718689828793,
            "unit": "iter/sec",
            "range": "stddev: 0.0001621038140497359",
            "extra": "mean: 15.342791666669308 msec\nrounds: 63"
          },
          {
            "name": "benchmarks/test_output_all.py::test_aoutput_all_concurrency[10]",
            "value": 18.379202995439357,
            "unit": "iter/sec",
            "range": "stddev: 0.0010946065839508906",
            "extra": "mean: 54.40932342105049 msec\nrounds: 19"
          },
          {
            "name": "benchmarks/test_output_all.py::test_aoutput_all_concurrency[50]",
            "value": 3.5502992998877976,
            "unit": "iter/sec",
            "range": "stddev: 0.0007538098060716154",
            "extra": "mean: 281.66639359999976 msec\nrounds: 5"
          },
          {
            "name": "benchmarks/test_process_group.py::test_process_group_start_exit",
            "value": 66.76587094463954,
            "unit": "iter/sec",
            "range": "stddev: 0.00010217010867740875",
            "extra": "mean: 14.977712203128046 msec\nrounds: 64"
          },
          {
            "name": "benchmarks/test_pty.py::test_pty_output_relay",
            "value": 47.41316457463816,
            "unit": "iter/sec",
            "range": "stddev: 0.00030161865009066665",
            "extra": "mean: 21.091188680852394 msec\nrounds: 47"
          },
          {
            "name": "benchmarks/test_spawn_capture.py::test_spawn_capture_processkit",
            "value": 66.39845573852257,
            "unit": "iter/sec",
            "range": "stddev: 0.00012336115553584164",
            "extra": "mean: 15.060591227271981 msec\nrounds: 66"
          },
          {
            "name": "benchmarks/test_spawn_capture.py::test_spawn_capture_subprocess",
            "value": 67.21728862371505,
            "unit": "iter/sec",
            "range": "stddev: 0.00006883399027709429",
            "extra": "mean: 14.877124925375053 msec\nrounds: 67"
          },
          {
            "name": "benchmarks/test_spawn_capture.py::test_spawn_capture_asyncio_subprocess",
            "value": 66.03569297882012,
            "unit": "iter/sec",
            "range": "stddev: 0.0000950934119641511",
            "extra": "mean: 15.143325600001408 msec\nrounds: 65"
          },
          {
            "name": "benchmarks/test_streaming_throughput.py::test_stdout_lines_throughput",
            "value": 3.3544000389862814,
            "unit": "iter/sec",
            "range": "stddev: 0.005255984206931441",
            "extra": "mean: 298.1159039999909 msec\nrounds: 5"
          },
          {
            "name": "benchmarks/test_supervisor.py::test_live_supervisor_session_restarts",
            "value": 8.473654797132882,
            "unit": "iter/sec",
            "range": "stddev: 0.00041901070861058567",
            "extra": "mean: 118.01283199999564 msec\nrounds: 9"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "dependabot[bot]",
            "username": "dependabot[bot]",
            "email": "49699333+dependabot[bot]@users.noreply.github.com"
          },
          "committer": {
            "name": "Zhelezniakou Anton",
            "username": "ZelAnton",
            "email": "github@zelanton.net"
          },
          "id": "e56827e7c1d0bcfb445cda9595a4cc2f42a7f5a5",
          "message": "Update: Bump the python-dependencies group with 4 updates\n\nBumps the python-dependencies group with 4 updates: [maturin](https://github.com/pyo3/maturin), [ruff](https://github.com/astral-sh/ruff), [hypothesis](https://github.com/HypothesisWorks/hypothesis) and [pytest-benchmark](https://github.com/ionelmc/pytest-benchmark).\n\n\nUpdates `maturin` from 1.14.1 to 1.15.0\n- [Release notes](https://github.com/pyo3/maturin/releases)\n- [Changelog](https://github.com/PyO3/maturin/blob/main/Changelog.md)\n- [Commits](https://github.com/pyo3/maturin/compare/v1.14.1...v1.15.0)\n\nUpdates `ruff` from 0.16.4 to 0.16.5\n- [Release notes](https://github.com/astral-sh/ruff/releases)\n- [Changelog](https://github.com/astral-sh/ruff/blob/main/CHANGELOG.md)\n- [Commits](https://github.com/astral-sh/ruff/compare/0.16.4...0.16.5)\n\nUpdates `hypothesis` from 6.165.10 to 6.167.0\n- [Release notes](https://github.com/HypothesisWorks/hypothesis/releases)\n- [Commits](https://github.com/HypothesisWorks/hypothesis/compare/v6.165.10...v6.167.0)\n\nUpdates `pytest-benchmark` from 5.2.3 to 5.3.0\n- [Release notes](https://github.com/ionelmc/pytest-benchmark/releases)\n- [Changelog](https://github.com/ionelmc/pytest-benchmark/blob/master/CHANGELOG.rst)\n- [Commits](https://github.com/ionelmc/pytest-benchmark/compare/v5.2.3...v5.3.0)\n\n---\nupdated-dependencies:\n- dependency-name: maturin\n  dependency-version: 1.15.0\n  dependency-type: direct:development\n  update-type: version-update:semver-minor\n  dependency-group: python-dependencies\n- dependency-name: ruff\n  dependency-version: 0.16.5\n  dependency-type: direct:development\n  update-type: version-update:semver-patch\n  dependency-group: python-dependencies\n- dependency-name: hypothesis\n  dependency-version: 6.167.0\n  dependency-type: direct:development\n  update-type: version-update:semver-minor\n  dependency-group: python-dependencies\n- dependency-name: pytest-benchmark\n  dependency-version: 5.3.0\n  dependency-type: direct:development\n  update-type: version-update:semver-minor\n  dependency-group: python-dependencies\n...\n\nSigned-off-by: dependabot[bot] <support@github.com>",
          "timestamp": "2026-09-02T05:35:51Z",
          "url": "https://github.com/ZelAnton/processkit-py/commit/e56827e7c1d0bcfb445cda9595a4cc2f42a7f5a5"
        },
        "date": 1789199703381,
        "tool": "pytest",
        "benches": [
          {
            "name": "benchmarks/test_aoutput_as_completed.py::test_aoutput_as_completed_throughput",
            "value": 15.08456512802748,
            "unit": "iter/sec",
            "range": "stddev: 0.0027046627163705896",
            "extra": "mean: 66.29292866666579 msec\nrounds: 15"
          },
          {
            "name": "benchmarks/test_lifecycle_events.py::test_lifecycle_events_throughput",
            "value": 29.702015933597636,
            "unit": "iter/sec",
            "range": "stddev: 0.0011318578760719992",
            "extra": "mean: 33.66774841935369 msec\nrounds: 31"
          },
          {
            "name": "benchmarks/test_output_all.py::test_output_all_concurrency[1]",
            "value": 85.90155496089852,
            "unit": "iter/sec",
            "range": "stddev: 0.00009613330059192168",
            "extra": "mean: 11.641232809524686 msec\nrounds: 84"
          },
          {
            "name": "benchmarks/test_output_all.py::test_output_all_concurrency[10]",
            "value": 23.56163740787807,
            "unit": "iter/sec",
            "range": "stddev: 0.0012033808774862995",
            "extra": "mean: 42.44187204347861 msec\nrounds: 23"
          },
          {
            "name": "benchmarks/test_output_all.py::test_output_all_concurrency[50]",
            "value": 4.499067017224855,
            "unit": "iter/sec",
            "range": "stddev: 0.001402300531378514",
            "extra": "mean: 222.26830500000574 msec\nrounds: 5"
          },
          {
            "name": "benchmarks/test_output_all.py::test_aoutput_all_concurrency[1]",
            "value": 84.00100914192448,
            "unit": "iter/sec",
            "range": "stddev: 0.0001590702203830294",
            "extra": "mean: 11.90461888749983 msec\nrounds: 80"
          },
          {
            "name": "benchmarks/test_output_all.py::test_aoutput_all_concurrency[10]",
            "value": 23.254940248257594,
            "unit": "iter/sec",
            "range": "stddev: 0.001720882029146716",
            "extra": "mean: 43.00161554166652 msec\nrounds: 24"
          },
          {
            "name": "benchmarks/test_output_all.py::test_aoutput_all_concurrency[50]",
            "value": 4.49402550183481,
            "unit": "iter/sec",
            "range": "stddev: 0.0011660759119031165",
            "extra": "mean: 222.5176514000026 msec\nrounds: 5"
          },
          {
            "name": "benchmarks/test_process_group.py::test_process_group_start_exit",
            "value": 83.97279340578135,
            "unit": "iter/sec",
            "range": "stddev: 0.0008300432663540015",
            "extra": "mean: 11.908618963855409 msec\nrounds: 83"
          },
          {
            "name": "benchmarks/test_pty.py::test_pty_output_relay",
            "value": 60.24795500860004,
            "unit": "iter/sec",
            "range": "stddev: 0.0003242324201216837",
            "extra": "mean: 16.59807374137854 msec\nrounds: 58"
          },
          {
            "name": "benchmarks/test_spawn_capture.py::test_spawn_capture_processkit",
            "value": 83.41504280652599,
            "unit": "iter/sec",
            "range": "stddev: 0.0005544093013111936",
            "extra": "mean: 11.988245361444145 msec\nrounds: 83"
          },
          {
            "name": "benchmarks/test_spawn_capture.py::test_spawn_capture_subprocess",
            "value": 85.58069013431576,
            "unit": "iter/sec",
            "range": "stddev: 0.00018878242769553903",
            "extra": "mean: 11.684878895350536 msec\nrounds: 86"
          },
          {
            "name": "benchmarks/test_spawn_capture.py::test_spawn_capture_asyncio_subprocess",
            "value": 84.11662334912906,
            "unit": "iter/sec",
            "range": "stddev: 0.0001878272338502372",
            "extra": "mean: 11.888256567901736 msec\nrounds: 81"
          },
          {
            "name": "benchmarks/test_streaming_throughput.py::test_stdout_lines_throughput",
            "value": 4.242808309660849,
            "unit": "iter/sec",
            "range": "stddev: 0.0037747447996401232",
            "extra": "mean: 235.6929484000034 msec\nrounds: 5"
          },
          {
            "name": "benchmarks/test_supervisor.py::test_live_supervisor_session_restarts",
            "value": 10.46516426948085,
            "unit": "iter/sec",
            "range": "stddev: 0.0011450015473778393",
            "extra": "mean: 95.55511736363863 msec\nrounds: 11"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "dependabot[bot]",
            "username": "dependabot[bot]",
            "email": "49699333+dependabot[bot]@users.noreply.github.com"
          },
          "committer": {
            "name": "Zhelezniakou Anton",
            "username": "ZelAnton",
            "email": "github@zelanton.net"
          },
          "id": "e56827e7c1d0bcfb445cda9595a4cc2f42a7f5a5",
          "message": "Update: Bump the python-dependencies group with 4 updates\n\nBumps the python-dependencies group with 4 updates: [maturin](https://github.com/pyo3/maturin), [ruff](https://github.com/astral-sh/ruff), [hypothesis](https://github.com/HypothesisWorks/hypothesis) and [pytest-benchmark](https://github.com/ionelmc/pytest-benchmark).\n\n\nUpdates `maturin` from 1.14.1 to 1.15.0\n- [Release notes](https://github.com/pyo3/maturin/releases)\n- [Changelog](https://github.com/PyO3/maturin/blob/main/Changelog.md)\n- [Commits](https://github.com/pyo3/maturin/compare/v1.14.1...v1.15.0)\n\nUpdates `ruff` from 0.16.4 to 0.16.5\n- [Release notes](https://github.com/astral-sh/ruff/releases)\n- [Changelog](https://github.com/astral-sh/ruff/blob/main/CHANGELOG.md)\n- [Commits](https://github.com/astral-sh/ruff/compare/0.16.4...0.16.5)\n\nUpdates `hypothesis` from 6.165.10 to 6.167.0\n- [Release notes](https://github.com/HypothesisWorks/hypothesis/releases)\n- [Commits](https://github.com/HypothesisWorks/hypothesis/compare/v6.165.10...v6.167.0)\n\nUpdates `pytest-benchmark` from 5.2.3 to 5.3.0\n- [Release notes](https://github.com/ionelmc/pytest-benchmark/releases)\n- [Changelog](https://github.com/ionelmc/pytest-benchmark/blob/master/CHANGELOG.rst)\n- [Commits](https://github.com/ionelmc/pytest-benchmark/compare/v5.2.3...v5.3.0)\n\n---\nupdated-dependencies:\n- dependency-name: maturin\n  dependency-version: 1.15.0\n  dependency-type: direct:development\n  update-type: version-update:semver-minor\n  dependency-group: python-dependencies\n- dependency-name: ruff\n  dependency-version: 0.16.5\n  dependency-type: direct:development\n  update-type: version-update:semver-patch\n  dependency-group: python-dependencies\n- dependency-name: hypothesis\n  dependency-version: 6.167.0\n  dependency-type: direct:development\n  update-type: version-update:semver-minor\n  dependency-group: python-dependencies\n- dependency-name: pytest-benchmark\n  dependency-version: 5.3.0\n  dependency-type: direct:development\n  update-type: version-update:semver-minor\n  dependency-group: python-dependencies\n...\n\nSigned-off-by: dependabot[bot] <support@github.com>",
          "timestamp": "2026-09-02T05:35:51Z",
          "url": "https://github.com/ZelAnton/processkit-py/commit/e56827e7c1d0bcfb445cda9595a4cc2f42a7f5a5"
        },
        "date": 1789287464306,
        "tool": "pytest",
        "benches": [
          {
            "name": "benchmarks/test_aoutput_as_completed.py::test_aoutput_as_completed_throughput",
            "value": 15.092820772284998,
            "unit": "iter/sec",
            "range": "stddev: 0.0028945613017500953",
            "extra": "mean: 66.25666700000198 msec\nrounds: 16"
          },
          {
            "name": "benchmarks/test_lifecycle_events.py::test_lifecycle_events_throughput",
            "value": 30.27973885263507,
            "unit": "iter/sec",
            "range": "stddev: 0.0011754176581247127",
            "extra": "mean: 33.02538389999938 msec\nrounds: 30"
          },
          {
            "name": "benchmarks/test_output_all.py::test_output_all_concurrency[1]",
            "value": 85.89419846088865,
            "unit": "iter/sec",
            "range": "stddev: 0.00019606430047918087",
            "extra": "mean: 11.642229835293746 msec\nrounds: 85"
          },
          {
            "name": "benchmarks/test_output_all.py::test_output_all_concurrency[10]",
            "value": 23.69041799936362,
            "unit": "iter/sec",
            "range": "stddev: 0.0010307855359651947",
            "extra": "mean: 42.211158960000716 msec\nrounds: 25"
          },
          {
            "name": "benchmarks/test_output_all.py::test_output_all_concurrency[50]",
            "value": 4.557736572377336,
            "unit": "iter/sec",
            "range": "stddev: 0.0012567711542458406",
            "extra": "mean: 219.4071517999987 msec\nrounds: 5"
          },
          {
            "name": "benchmarks/test_output_all.py::test_aoutput_all_concurrency[1]",
            "value": 84.28215132850823,
            "unit": "iter/sec",
            "range": "stddev: 0.00012012374916931746",
            "extra": "mean: 11.864908337499358 msec\nrounds: 80"
          },
          {
            "name": "benchmarks/test_output_all.py::test_aoutput_all_concurrency[10]",
            "value": 23.2088275247403,
            "unit": "iter/sec",
            "range": "stddev: 0.0008772141525702396",
            "extra": "mean: 43.0870537916667 msec\nrounds: 24"
          },
          {
            "name": "benchmarks/test_output_all.py::test_aoutput_all_concurrency[50]",
            "value": 4.519932777896366,
            "unit": "iter/sec",
            "range": "stddev: 0.0026967396739811474",
            "extra": "mean: 221.2422284000013 msec\nrounds: 5"
          },
          {
            "name": "benchmarks/test_process_group.py::test_process_group_start_exit",
            "value": 85.83213358403673,
            "unit": "iter/sec",
            "range": "stddev: 0.00009797872340595632",
            "extra": "mean: 11.65064828571362 msec\nrounds: 84"
          },
          {
            "name": "benchmarks/test_pty.py::test_pty_output_relay",
            "value": 60.822394620796665,
            "unit": "iter/sec",
            "range": "stddev: 0.00024566036209455",
            "extra": "mean: 16.44131255000071 msec\nrounds: 60"
          },
          {
            "name": "benchmarks/test_spawn_capture.py::test_spawn_capture_processkit",
            "value": 85.49565178428139,
            "unit": "iter/sec",
            "range": "stddev: 0.00012192366084837357",
            "extra": "mean: 11.696501273809258 msec\nrounds: 84"
          },
          {
            "name": "benchmarks/test_spawn_capture.py::test_spawn_capture_subprocess",
            "value": 86.62947034937741,
            "unit": "iter/sec",
            "range": "stddev: 0.00020672017309385481",
            "extra": "mean: 11.543415837208643 msec\nrounds: 86"
          },
          {
            "name": "benchmarks/test_spawn_capture.py::test_spawn_capture_asyncio_subprocess",
            "value": 85.18399828814319,
            "unit": "iter/sec",
            "range": "stddev: 0.0001199684018484697",
            "extra": "mean: 11.739293999999887 msec\nrounds: 82"
          },
          {
            "name": "benchmarks/test_streaming_throughput.py::test_stdout_lines_throughput",
            "value": 4.353875459956016,
            "unit": "iter/sec",
            "range": "stddev: 0.0029058190482863433",
            "extra": "mean: 229.68043280000074 msec\nrounds: 5"
          },
          {
            "name": "benchmarks/test_supervisor.py::test_live_supervisor_session_restarts",
            "value": 10.581961321682813,
            "unit": "iter/sec",
            "range": "stddev: 0.00021946154696339589",
            "extra": "mean: 94.50043990908986 msec\nrounds: 11"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "dependabot[bot]",
            "username": "dependabot[bot]",
            "email": "49699333+dependabot[bot]@users.noreply.github.com"
          },
          "committer": {
            "name": "Zhelezniakou Anton",
            "username": "ZelAnton",
            "email": "github@zelanton.net"
          },
          "id": "e56827e7c1d0bcfb445cda9595a4cc2f42a7f5a5",
          "message": "Update: Bump the python-dependencies group with 4 updates\n\nBumps the python-dependencies group with 4 updates: [maturin](https://github.com/pyo3/maturin), [ruff](https://github.com/astral-sh/ruff), [hypothesis](https://github.com/HypothesisWorks/hypothesis) and [pytest-benchmark](https://github.com/ionelmc/pytest-benchmark).\n\n\nUpdates `maturin` from 1.14.1 to 1.15.0\n- [Release notes](https://github.com/pyo3/maturin/releases)\n- [Changelog](https://github.com/PyO3/maturin/blob/main/Changelog.md)\n- [Commits](https://github.com/pyo3/maturin/compare/v1.14.1...v1.15.0)\n\nUpdates `ruff` from 0.16.4 to 0.16.5\n- [Release notes](https://github.com/astral-sh/ruff/releases)\n- [Changelog](https://github.com/astral-sh/ruff/blob/main/CHANGELOG.md)\n- [Commits](https://github.com/astral-sh/ruff/compare/0.16.4...0.16.5)\n\nUpdates `hypothesis` from 6.165.10 to 6.167.0\n- [Release notes](https://github.com/HypothesisWorks/hypothesis/releases)\n- [Commits](https://github.com/HypothesisWorks/hypothesis/compare/v6.165.10...v6.167.0)\n\nUpdates `pytest-benchmark` from 5.2.3 to 5.3.0\n- [Release notes](https://github.com/ionelmc/pytest-benchmark/releases)\n- [Changelog](https://github.com/ionelmc/pytest-benchmark/blob/master/CHANGELOG.rst)\n- [Commits](https://github.com/ionelmc/pytest-benchmark/compare/v5.2.3...v5.3.0)\n\n---\nupdated-dependencies:\n- dependency-name: maturin\n  dependency-version: 1.15.0\n  dependency-type: direct:development\n  update-type: version-update:semver-minor\n  dependency-group: python-dependencies\n- dependency-name: ruff\n  dependency-version: 0.16.5\n  dependency-type: direct:development\n  update-type: version-update:semver-patch\n  dependency-group: python-dependencies\n- dependency-name: hypothesis\n  dependency-version: 6.167.0\n  dependency-type: direct:development\n  update-type: version-update:semver-minor\n  dependency-group: python-dependencies\n- dependency-name: pytest-benchmark\n  dependency-version: 5.3.0\n  dependency-type: direct:development\n  update-type: version-update:semver-minor\n  dependency-group: python-dependencies\n...\n\nSigned-off-by: dependabot[bot] <support@github.com>",
          "timestamp": "2026-09-02T05:35:51Z",
          "url": "https://github.com/ZelAnton/processkit-py/commit/e56827e7c1d0bcfb445cda9595a4cc2f42a7f5a5"
        },
        "date": 1789376011557,
        "tool": "pytest",
        "benches": [
          {
            "name": "benchmarks/test_aoutput_as_completed.py::test_aoutput_as_completed_throughput",
            "value": 11.524577831193367,
            "unit": "iter/sec",
            "range": "stddev: 0.005517321119999941",
            "extra": "mean: 86.77107436363681 msec\nrounds: 11"
          },
          {
            "name": "benchmarks/test_lifecycle_events.py::test_lifecycle_events_throughput",
            "value": 19.24078697939982,
            "unit": "iter/sec",
            "range": "stddev: 0.005515580662253858",
            "extra": "mean: 51.97292611111237 msec\nrounds: 18"
          },
          {
            "name": "benchmarks/test_output_all.py::test_output_all_concurrency[1]",
            "value": 69.49723587059856,
            "unit": "iter/sec",
            "range": "stddev: 0.0002394312519207136",
            "extra": "mean: 14.389061485293679 msec\nrounds: 68"
          },
          {
            "name": "benchmarks/test_output_all.py::test_output_all_concurrency[10]",
            "value": 18.215744299606847,
            "unit": "iter/sec",
            "range": "stddev: 0.0010956745198072524",
            "extra": "mean: 54.8975646315799 msec\nrounds: 19"
          },
          {
            "name": "benchmarks/test_output_all.py::test_output_all_concurrency[50]",
            "value": 3.477659656602261,
            "unit": "iter/sec",
            "range": "stddev: 0.0018652692883744104",
            "extra": "mean: 287.5497026000005 msec\nrounds: 5"
          },
          {
            "name": "benchmarks/test_output_all.py::test_aoutput_all_concurrency[1]",
            "value": 68.84048145647303,
            "unit": "iter/sec",
            "range": "stddev: 0.00023962391455466863",
            "extra": "mean: 14.5263365223889 msec\nrounds: 67"
          },
          {
            "name": "benchmarks/test_output_all.py::test_aoutput_all_concurrency[10]",
            "value": 18.269219069903986,
            "unit": "iter/sec",
            "range": "stddev: 0.0011993553566488342",
            "extra": "mean: 54.736877157894604 msec\nrounds: 19"
          },
          {
            "name": "benchmarks/test_output_all.py::test_aoutput_all_concurrency[50]",
            "value": 3.470869460491281,
            "unit": "iter/sec",
            "range": "stddev: 0.00161296710502914",
            "extra": "mean: 288.11224720000155 msec\nrounds: 5"
          },
          {
            "name": "benchmarks/test_process_group.py::test_process_group_start_exit",
            "value": 69.46316786112193,
            "unit": "iter/sec",
            "range": "stddev: 0.00019167308869531894",
            "extra": "mean: 14.396118558821058 msec\nrounds: 68"
          },
          {
            "name": "benchmarks/test_pty.py::test_pty_output_relay",
            "value": 48.95239268852312,
            "unit": "iter/sec",
            "range": "stddev: 0.00047046715349351745",
            "extra": "mean: 20.42801066666655 msec\nrounds: 48"
          },
          {
            "name": "benchmarks/test_spawn_capture.py::test_spawn_capture_processkit",
            "value": 69.55909825429691,
            "unit": "iter/sec",
            "range": "stddev: 0.00017840202698383715",
            "extra": "mean: 14.376264573530845 msec\nrounds: 68"
          },
          {
            "name": "benchmarks/test_spawn_capture.py::test_spawn_capture_subprocess",
            "value": 70.61624715714656,
            "unit": "iter/sec",
            "range": "stddev: 0.00017939204625109123",
            "extra": "mean: 14.161047071428762 msec\nrounds: 70"
          },
          {
            "name": "benchmarks/test_spawn_capture.py::test_spawn_capture_asyncio_subprocess",
            "value": 69.19066337932661,
            "unit": "iter/sec",
            "range": "stddev: 0.0002301473919276721",
            "extra": "mean: 14.452817058822836 msec\nrounds: 68"
          },
          {
            "name": "benchmarks/test_streaming_throughput.py::test_stdout_lines_throughput",
            "value": 2.401867526555905,
            "unit": "iter/sec",
            "range": "stddev: 0.02726101965910115",
            "extra": "mean: 416.3426953999931 msec\nrounds: 5"
          },
          {
            "name": "benchmarks/test_supervisor.py::test_live_supervisor_session_restarts",
            "value": 8.684323285397848,
            "unit": "iter/sec",
            "range": "stddev: 0.0009850196667892876",
            "extra": "mean: 115.15001999999679 msec\nrounds: 9"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "dependabot[bot]",
            "username": "dependabot[bot]",
            "email": "49699333+dependabot[bot]@users.noreply.github.com"
          },
          "committer": {
            "name": "Zhelezniakou Anton",
            "username": "ZelAnton",
            "email": "github@zelanton.net"
          },
          "id": "e56827e7c1d0bcfb445cda9595a4cc2f42a7f5a5",
          "message": "Update: Bump the python-dependencies group with 4 updates\n\nBumps the python-dependencies group with 4 updates: [maturin](https://github.com/pyo3/maturin), [ruff](https://github.com/astral-sh/ruff), [hypothesis](https://github.com/HypothesisWorks/hypothesis) and [pytest-benchmark](https://github.com/ionelmc/pytest-benchmark).\n\n\nUpdates `maturin` from 1.14.1 to 1.15.0\n- [Release notes](https://github.com/pyo3/maturin/releases)\n- [Changelog](https://github.com/PyO3/maturin/blob/main/Changelog.md)\n- [Commits](https://github.com/pyo3/maturin/compare/v1.14.1...v1.15.0)\n\nUpdates `ruff` from 0.16.4 to 0.16.5\n- [Release notes](https://github.com/astral-sh/ruff/releases)\n- [Changelog](https://github.com/astral-sh/ruff/blob/main/CHANGELOG.md)\n- [Commits](https://github.com/astral-sh/ruff/compare/0.16.4...0.16.5)\n\nUpdates `hypothesis` from 6.165.10 to 6.167.0\n- [Release notes](https://github.com/HypothesisWorks/hypothesis/releases)\n- [Commits](https://github.com/HypothesisWorks/hypothesis/compare/v6.165.10...v6.167.0)\n\nUpdates `pytest-benchmark` from 5.2.3 to 5.3.0\n- [Release notes](https://github.com/ionelmc/pytest-benchmark/releases)\n- [Changelog](https://github.com/ionelmc/pytest-benchmark/blob/master/CHANGELOG.rst)\n- [Commits](https://github.com/ionelmc/pytest-benchmark/compare/v5.2.3...v5.3.0)\n\n---\nupdated-dependencies:\n- dependency-name: maturin\n  dependency-version: 1.15.0\n  dependency-type: direct:development\n  update-type: version-update:semver-minor\n  dependency-group: python-dependencies\n- dependency-name: ruff\n  dependency-version: 0.16.5\n  dependency-type: direct:development\n  update-type: version-update:semver-patch\n  dependency-group: python-dependencies\n- dependency-name: hypothesis\n  dependency-version: 6.167.0\n  dependency-type: direct:development\n  update-type: version-update:semver-minor\n  dependency-group: python-dependencies\n- dependency-name: pytest-benchmark\n  dependency-version: 5.3.0\n  dependency-type: direct:development\n  update-type: version-update:semver-minor\n  dependency-group: python-dependencies\n...\n\nSigned-off-by: dependabot[bot] <support@github.com>",
          "timestamp": "2026-09-02T05:35:51Z",
          "url": "https://github.com/ZelAnton/processkit-py/commit/e56827e7c1d0bcfb445cda9595a4cc2f42a7f5a5"
        },
        "date": 1789461601667,
        "tool": "pytest",
        "benches": [
          {
            "name": "benchmarks/test_aoutput_as_completed.py::test_aoutput_as_completed_throughput",
            "value": 11.924117198904886,
            "unit": "iter/sec",
            "range": "stddev: 0.0025138767681828172",
            "extra": "mean: 83.86365072727062 msec\nrounds: 11"
          },
          {
            "name": "benchmarks/test_lifecycle_events.py::test_lifecycle_events_throughput",
            "value": 18.067759373436594,
            "unit": "iter/sec",
            "range": "stddev: 0.00545192114103154",
            "extra": "mean: 55.34720599999856 msec\nrounds: 19"
          },
          {
            "name": "benchmarks/test_output_all.py::test_output_all_concurrency[1]",
            "value": 69.62981327181309,
            "unit": "iter/sec",
            "range": "stddev: 0.0001126458807237665",
            "extra": "mean: 14.361664250000379 msec\nrounds: 68"
          },
          {
            "name": "benchmarks/test_output_all.py::test_output_all_concurrency[10]",
            "value": 18.04179787754087,
            "unit": "iter/sec",
            "range": "stddev: 0.0016013609419379881",
            "extra": "mean: 55.426848631578935 msec\nrounds: 19"
          },
          {
            "name": "benchmarks/test_output_all.py::test_output_all_concurrency[50]",
            "value": 3.5200210228045696,
            "unit": "iter/sec",
            "range": "stddev: 0.0007248263270048821",
            "extra": "mean: 284.0892124000021 msec\nrounds: 5"
          },
          {
            "name": "benchmarks/test_output_all.py::test_aoutput_all_concurrency[1]",
            "value": 68.14769701117292,
            "unit": "iter/sec",
            "range": "stddev: 0.00016195608951900188",
            "extra": "mean: 14.674010184614872 msec\nrounds: 65"
          },
          {
            "name": "benchmarks/test_output_all.py::test_aoutput_all_concurrency[10]",
            "value": 18.096583757206353,
            "unit": "iter/sec",
            "range": "stddev: 0.0008480516376887908",
            "extra": "mean: 55.25904852631557 msec\nrounds: 19"
          },
          {
            "name": "benchmarks/test_output_all.py::test_aoutput_all_concurrency[50]",
            "value": 3.4960450672037333,
            "unit": "iter/sec",
            "range": "stddev: 0.001591759608103678",
            "extra": "mean: 286.03750259999856 msec\nrounds: 5"
          },
          {
            "name": "benchmarks/test_process_group.py::test_process_group_start_exit",
            "value": 69.22801513044573,
            "unit": "iter/sec",
            "range": "stddev: 0.0001289027657110179",
            "extra": "mean: 14.4450190882363 msec\nrounds: 68"
          },
          {
            "name": "benchmarks/test_pty.py::test_pty_output_relay",
            "value": 48.601261930371564,
            "unit": "iter/sec",
            "range": "stddev: 0.0004260333280467582",
            "extra": "mean: 20.575597428573907 msec\nrounds: 49"
          },
          {
            "name": "benchmarks/test_spawn_capture.py::test_spawn_capture_processkit",
            "value": 68.98199859559982,
            "unit": "iter/sec",
            "range": "stddev: 0.00018443203013849318",
            "extra": "mean: 14.496535623190647 msec\nrounds: 69"
          },
          {
            "name": "benchmarks/test_spawn_capture.py::test_spawn_capture_subprocess",
            "value": 70.22510083074665,
            "unit": "iter/sec",
            "range": "stddev: 0.00010799934363932965",
            "extra": "mean: 14.239922594203952 msec\nrounds: 69"
          },
          {
            "name": "benchmarks/test_spawn_capture.py::test_spawn_capture_asyncio_subprocess",
            "value": 68.93612206790468,
            "unit": "iter/sec",
            "range": "stddev: 0.00013272291828712158",
            "extra": "mean: 14.506182970590691 msec\nrounds: 68"
          },
          {
            "name": "benchmarks/test_streaming_throughput.py::test_stdout_lines_throughput",
            "value": 2.484517845063114,
            "unit": "iter/sec",
            "range": "stddev: 0.06433971797125522",
            "extra": "mean: 402.49258099999565 msec\nrounds: 5"
          },
          {
            "name": "benchmarks/test_supervisor.py::test_live_supervisor_session_restarts",
            "value": 8.769117262676414,
            "unit": "iter/sec",
            "range": "stddev: 0.0009007355020396967",
            "extra": "mean: 114.03656377777655 msec\nrounds: 9"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "dependabot[bot]",
            "username": "dependabot[bot]",
            "email": "49699333+dependabot[bot]@users.noreply.github.com"
          },
          "committer": {
            "name": "Zhelezniakou Anton",
            "username": "ZelAnton",
            "email": "github@zelanton.net"
          },
          "id": "e56827e7c1d0bcfb445cda9595a4cc2f42a7f5a5",
          "message": "Update: Bump the python-dependencies group with 4 updates\n\nBumps the python-dependencies group with 4 updates: [maturin](https://github.com/pyo3/maturin), [ruff](https://github.com/astral-sh/ruff), [hypothesis](https://github.com/HypothesisWorks/hypothesis) and [pytest-benchmark](https://github.com/ionelmc/pytest-benchmark).\n\n\nUpdates `maturin` from 1.14.1 to 1.15.0\n- [Release notes](https://github.com/pyo3/maturin/releases)\n- [Changelog](https://github.com/PyO3/maturin/blob/main/Changelog.md)\n- [Commits](https://github.com/pyo3/maturin/compare/v1.14.1...v1.15.0)\n\nUpdates `ruff` from 0.16.4 to 0.16.5\n- [Release notes](https://github.com/astral-sh/ruff/releases)\n- [Changelog](https://github.com/astral-sh/ruff/blob/main/CHANGELOG.md)\n- [Commits](https://github.com/astral-sh/ruff/compare/0.16.4...0.16.5)\n\nUpdates `hypothesis` from 6.165.10 to 6.167.0\n- [Release notes](https://github.com/HypothesisWorks/hypothesis/releases)\n- [Commits](https://github.com/HypothesisWorks/hypothesis/compare/v6.165.10...v6.167.0)\n\nUpdates `pytest-benchmark` from 5.2.3 to 5.3.0\n- [Release notes](https://github.com/ionelmc/pytest-benchmark/releases)\n- [Changelog](https://github.com/ionelmc/pytest-benchmark/blob/master/CHANGELOG.rst)\n- [Commits](https://github.com/ionelmc/pytest-benchmark/compare/v5.2.3...v5.3.0)\n\n---\nupdated-dependencies:\n- dependency-name: maturin\n  dependency-version: 1.15.0\n  dependency-type: direct:development\n  update-type: version-update:semver-minor\n  dependency-group: python-dependencies\n- dependency-name: ruff\n  dependency-version: 0.16.5\n  dependency-type: direct:development\n  update-type: version-update:semver-patch\n  dependency-group: python-dependencies\n- dependency-name: hypothesis\n  dependency-version: 6.167.0\n  dependency-type: direct:development\n  update-type: version-update:semver-minor\n  dependency-group: python-dependencies\n- dependency-name: pytest-benchmark\n  dependency-version: 5.3.0\n  dependency-type: direct:development\n  update-type: version-update:semver-minor\n  dependency-group: python-dependencies\n...\n\nSigned-off-by: dependabot[bot] <support@github.com>",
          "timestamp": "2026-09-02T05:35:51Z",
          "url": "https://github.com/ZelAnton/processkit-py/commit/e56827e7c1d0bcfb445cda9595a4cc2f42a7f5a5"
        },
        "date": 1789547655880,
        "tool": "pytest",
        "benches": [
          {
            "name": "benchmarks/test_aoutput_as_completed.py::test_aoutput_as_completed_throughput",
            "value": 16.51515951402023,
            "unit": "iter/sec",
            "range": "stddev: 0.006889760625983055",
            "extra": "mean: 60.55042938889383 msec\nrounds: 18"
          },
          {
            "name": "benchmarks/test_lifecycle_events.py::test_lifecycle_events_throughput",
            "value": 40.477866854199526,
            "unit": "iter/sec",
            "range": "stddev: 0.0008087343805748397",
            "extra": "mean: 24.70485916666459 msec\nrounds: 42"
          },
          {
            "name": "benchmarks/test_output_all.py::test_output_all_concurrency[1]",
            "value": 98.99736767129627,
            "unit": "iter/sec",
            "range": "stddev: 0.0022246097568476677",
            "extra": "mean: 10.101278685715442 msec\nrounds: 105"
          },
          {
            "name": "benchmarks/test_output_all.py::test_output_all_concurrency[10]",
            "value": 28.427562652433036,
            "unit": "iter/sec",
            "range": "stddev: 0.0011229597103028287",
            "extra": "mean: 35.17712764285871 msec\nrounds: 28"
          },
          {
            "name": "benchmarks/test_output_all.py::test_output_all_concurrency[50]",
            "value": 5.1225514294880545,
            "unit": "iter/sec",
            "range": "stddev: 0.005293962483637468",
            "extra": "mean: 195.21521916666038 msec\nrounds: 6"
          },
          {
            "name": "benchmarks/test_output_all.py::test_aoutput_all_concurrency[1]",
            "value": 96.43364462441663,
            "unit": "iter/sec",
            "range": "stddev: 0.0003546425050922531",
            "extra": "mean: 10.36982480434846 msec\nrounds: 92"
          },
          {
            "name": "benchmarks/test_output_all.py::test_aoutput_all_concurrency[10]",
            "value": 26.593974342608348,
            "unit": "iter/sec",
            "range": "stddev: 0.0012396756287307695",
            "extra": "mean: 37.60250300000551 msec\nrounds: 26"
          },
          {
            "name": "benchmarks/test_output_all.py::test_aoutput_all_concurrency[50]",
            "value": 4.857223399621345,
            "unit": "iter/sec",
            "range": "stddev: 0.006473836925270146",
            "extra": "mean: 205.8789389999968 msec\nrounds: 6"
          },
          {
            "name": "benchmarks/test_process_group.py::test_process_group_start_exit",
            "value": 104.47479588171639,
            "unit": "iter/sec",
            "range": "stddev: 0.00046293989044716744",
            "extra": "mean: 9.571686563830895 msec\nrounds: 94"
          },
          {
            "name": "benchmarks/test_pty.py::test_pty_output_relay",
            "value": 70.44947167245674,
            "unit": "iter/sec",
            "range": "stddev: 0.00043373010938225673",
            "extra": "mean: 14.194570608695777 msec\nrounds: 69"
          },
          {
            "name": "benchmarks/test_spawn_capture.py::test_spawn_capture_processkit",
            "value": 103.33444212553798,
            "unit": "iter/sec",
            "range": "stddev: 0.0003152509172383686",
            "extra": "mean: 9.677315514851566 msec\nrounds: 101"
          },
          {
            "name": "benchmarks/test_spawn_capture.py::test_spawn_capture_subprocess",
            "value": 101.29239463216253,
            "unit": "iter/sec",
            "range": "stddev: 0.0015560092350607358",
            "extra": "mean: 9.87240950943496 msec\nrounds: 106"
          },
          {
            "name": "benchmarks/test_spawn_capture.py::test_spawn_capture_asyncio_subprocess",
            "value": 101.85078137183643,
            "unit": "iter/sec",
            "range": "stddev: 0.00024592729712544383",
            "extra": "mean: 9.818285010001091 msec\nrounds: 100"
          },
          {
            "name": "benchmarks/test_streaming_throughput.py::test_stdout_lines_throughput",
            "value": 6.08331956946069,
            "unit": "iter/sec",
            "range": "stddev: 0.004061729603709504",
            "extra": "mean: 164.383933571429 msec\nrounds: 7"
          },
          {
            "name": "benchmarks/test_supervisor.py::test_live_supervisor_session_restarts",
            "value": 12.523128052053597,
            "unit": "iter/sec",
            "range": "stddev: 0.0014997434403415959",
            "extra": "mean: 79.85225383333965 msec\nrounds: 12"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "dependabot[bot]",
            "username": "dependabot[bot]",
            "email": "49699333+dependabot[bot]@users.noreply.github.com"
          },
          "committer": {
            "name": "Zhelezniakou Anton",
            "username": "ZelAnton",
            "email": "github@zelanton.net"
          },
          "id": "e56827e7c1d0bcfb445cda9595a4cc2f42a7f5a5",
          "message": "Update: Bump the python-dependencies group with 4 updates\n\nBumps the python-dependencies group with 4 updates: [maturin](https://github.com/pyo3/maturin), [ruff](https://github.com/astral-sh/ruff), [hypothesis](https://github.com/HypothesisWorks/hypothesis) and [pytest-benchmark](https://github.com/ionelmc/pytest-benchmark).\n\n\nUpdates `maturin` from 1.14.1 to 1.15.0\n- [Release notes](https://github.com/pyo3/maturin/releases)\n- [Changelog](https://github.com/PyO3/maturin/blob/main/Changelog.md)\n- [Commits](https://github.com/pyo3/maturin/compare/v1.14.1...v1.15.0)\n\nUpdates `ruff` from 0.16.4 to 0.16.5\n- [Release notes](https://github.com/astral-sh/ruff/releases)\n- [Changelog](https://github.com/astral-sh/ruff/blob/main/CHANGELOG.md)\n- [Commits](https://github.com/astral-sh/ruff/compare/0.16.4...0.16.5)\n\nUpdates `hypothesis` from 6.165.10 to 6.167.0\n- [Release notes](https://github.com/HypothesisWorks/hypothesis/releases)\n- [Commits](https://github.com/HypothesisWorks/hypothesis/compare/v6.165.10...v6.167.0)\n\nUpdates `pytest-benchmark` from 5.2.3 to 5.3.0\n- [Release notes](https://github.com/ionelmc/pytest-benchmark/releases)\n- [Changelog](https://github.com/ionelmc/pytest-benchmark/blob/master/CHANGELOG.rst)\n- [Commits](https://github.com/ionelmc/pytest-benchmark/compare/v5.2.3...v5.3.0)\n\n---\nupdated-dependencies:\n- dependency-name: maturin\n  dependency-version: 1.15.0\n  dependency-type: direct:development\n  update-type: version-update:semver-minor\n  dependency-group: python-dependencies\n- dependency-name: ruff\n  dependency-version: 0.16.5\n  dependency-type: direct:development\n  update-type: version-update:semver-patch\n  dependency-group: python-dependencies\n- dependency-name: hypothesis\n  dependency-version: 6.167.0\n  dependency-type: direct:development\n  update-type: version-update:semver-minor\n  dependency-group: python-dependencies\n- dependency-name: pytest-benchmark\n  dependency-version: 5.3.0\n  dependency-type: direct:development\n  update-type: version-update:semver-minor\n  dependency-group: python-dependencies\n...\n\nSigned-off-by: dependabot[bot] <support@github.com>",
          "timestamp": "2026-09-02T05:35:51Z",
          "url": "https://github.com/ZelAnton/processkit-py/commit/e56827e7c1d0bcfb445cda9595a4cc2f42a7f5a5"
        },
        "date": 1789634319960,
        "tool": "pytest",
        "benches": [
          {
            "name": "benchmarks/test_aoutput_as_completed.py::test_aoutput_as_completed_throughput",
            "value": 11.382840033992945,
            "unit": "iter/sec",
            "range": "stddev: 0.009075527863407325",
            "extra": "mean: 87.85153766666909 msec\nrounds: 12"
          },
          {
            "name": "benchmarks/test_lifecycle_events.py::test_lifecycle_events_throughput",
            "value": 23.657853491043173,
            "unit": "iter/sec",
            "range": "stddev: 0.001733936210629692",
            "extra": "mean: 42.26926167999977 msec\nrounds: 25"
          },
          {
            "name": "benchmarks/test_output_all.py::test_output_all_concurrency[1]",
            "value": 67.16893793715036,
            "unit": "iter/sec",
            "range": "stddev: 0.00012915288591296763",
            "extra": "mean: 14.88783403030274 msec\nrounds: 66"
          },
          {
            "name": "benchmarks/test_output_all.py::test_output_all_concurrency[10]",
            "value": 18.773305279981994,
            "unit": "iter/sec",
            "range": "stddev: 0.0011476903546499574",
            "extra": "mean: 53.26712505263 msec\nrounds: 19"
          },
          {
            "name": "benchmarks/test_output_all.py::test_output_all_concurrency[50]",
            "value": 3.568380771532388,
            "unit": "iter/sec",
            "range": "stddev: 0.0017232717215084849",
            "extra": "mean: 280.23915160000286 msec\nrounds: 5"
          },
          {
            "name": "benchmarks/test_output_all.py::test_aoutput_all_concurrency[1]",
            "value": 65.80053169169574,
            "unit": "iter/sec",
            "range": "stddev: 0.0001385796758810464",
            "extra": "mean: 15.19744558730068 msec\nrounds: 63"
          },
          {
            "name": "benchmarks/test_output_all.py::test_aoutput_all_concurrency[10]",
            "value": 18.614668597710057,
            "unit": "iter/sec",
            "range": "stddev: 0.0011137505347414123",
            "extra": "mean: 53.72107457894889 msec\nrounds: 19"
          },
          {
            "name": "benchmarks/test_output_all.py::test_aoutput_all_concurrency[50]",
            "value": 3.5600179991946788,
            "unit": "iter/sec",
            "range": "stddev: 0.003406077631491355",
            "extra": "mean: 280.8974562000003 msec\nrounds: 5"
          },
          {
            "name": "benchmarks/test_process_group.py::test_process_group_start_exit",
            "value": 67.60363923911989,
            "unit": "iter/sec",
            "range": "stddev: 0.00014386972221964252",
            "extra": "mean: 14.792103076920371 msec\nrounds: 65"
          },
          {
            "name": "benchmarks/test_pty.py::test_pty_output_relay",
            "value": 47.59447642809734,
            "unit": "iter/sec",
            "range": "stddev: 0.00033265390736575233",
            "extra": "mean: 21.010841489363486 msec\nrounds: 47"
          },
          {
            "name": "benchmarks/test_spawn_capture.py::test_spawn_capture_processkit",
            "value": 67.3995092235372,
            "unit": "iter/sec",
            "range": "stddev: 0.0001127662208143756",
            "extra": "mean: 14.836903287877073 msec\nrounds: 66"
          },
          {
            "name": "benchmarks/test_spawn_capture.py::test_spawn_capture_subprocess",
            "value": 67.21242791521362,
            "unit": "iter/sec",
            "range": "stddev: 0.00016414824080672948",
            "extra": "mean: 14.878200818180066 msec\nrounds: 66"
          },
          {
            "name": "benchmarks/test_spawn_capture.py::test_spawn_capture_asyncio_subprocess",
            "value": 65.84929130039599,
            "unit": "iter/sec",
            "range": "stddev: 0.00021729989066376855",
            "extra": "mean: 15.186192292307728 msec\nrounds: 65"
          },
          {
            "name": "benchmarks/test_streaming_throughput.py::test_stdout_lines_throughput",
            "value": 3.3084499847306685,
            "unit": "iter/sec",
            "range": "stddev: 0.004113034978547263",
            "extra": "mean: 302.2563450000007 msec\nrounds: 5"
          },
          {
            "name": "benchmarks/test_supervisor.py::test_live_supervisor_session_restarts",
            "value": 8.508966404656796,
            "unit": "iter/sec",
            "range": "stddev: 0.0005557788968432485",
            "extra": "mean: 117.52308711111128 msec\nrounds: 9"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "dependabot[bot]",
            "username": "dependabot[bot]",
            "email": "49699333+dependabot[bot]@users.noreply.github.com"
          },
          "committer": {
            "name": "Zhelezniakou Anton",
            "username": "ZelAnton",
            "email": "github@zelanton.net"
          },
          "id": "e56827e7c1d0bcfb445cda9595a4cc2f42a7f5a5",
          "message": "Update: Bump the python-dependencies group with 4 updates\n\nBumps the python-dependencies group with 4 updates: [maturin](https://github.com/pyo3/maturin), [ruff](https://github.com/astral-sh/ruff), [hypothesis](https://github.com/HypothesisWorks/hypothesis) and [pytest-benchmark](https://github.com/ionelmc/pytest-benchmark).\n\n\nUpdates `maturin` from 1.14.1 to 1.15.0\n- [Release notes](https://github.com/pyo3/maturin/releases)\n- [Changelog](https://github.com/PyO3/maturin/blob/main/Changelog.md)\n- [Commits](https://github.com/pyo3/maturin/compare/v1.14.1...v1.15.0)\n\nUpdates `ruff` from 0.16.4 to 0.16.5\n- [Release notes](https://github.com/astral-sh/ruff/releases)\n- [Changelog](https://github.com/astral-sh/ruff/blob/main/CHANGELOG.md)\n- [Commits](https://github.com/astral-sh/ruff/compare/0.16.4...0.16.5)\n\nUpdates `hypothesis` from 6.165.10 to 6.167.0\n- [Release notes](https://github.com/HypothesisWorks/hypothesis/releases)\n- [Commits](https://github.com/HypothesisWorks/hypothesis/compare/v6.165.10...v6.167.0)\n\nUpdates `pytest-benchmark` from 5.2.3 to 5.3.0\n- [Release notes](https://github.com/ionelmc/pytest-benchmark/releases)\n- [Changelog](https://github.com/ionelmc/pytest-benchmark/blob/master/CHANGELOG.rst)\n- [Commits](https://github.com/ionelmc/pytest-benchmark/compare/v5.2.3...v5.3.0)\n\n---\nupdated-dependencies:\n- dependency-name: maturin\n  dependency-version: 1.15.0\n  dependency-type: direct:development\n  update-type: version-update:semver-minor\n  dependency-group: python-dependencies\n- dependency-name: ruff\n  dependency-version: 0.16.5\n  dependency-type: direct:development\n  update-type: version-update:semver-patch\n  dependency-group: python-dependencies\n- dependency-name: hypothesis\n  dependency-version: 6.167.0\n  dependency-type: direct:development\n  update-type: version-update:semver-minor\n  dependency-group: python-dependencies\n- dependency-name: pytest-benchmark\n  dependency-version: 5.3.0\n  dependency-type: direct:development\n  update-type: version-update:semver-minor\n  dependency-group: python-dependencies\n...\n\nSigned-off-by: dependabot[bot] <support@github.com>",
          "timestamp": "2026-09-02T05:35:51Z",
          "url": "https://github.com/ZelAnton/processkit-py/commit/e56827e7c1d0bcfb445cda9595a4cc2f42a7f5a5"
        },
        "date": 1789719287916,
        "tool": "pytest",
        "benches": [
          {
            "name": "benchmarks/test_aoutput_as_completed.py::test_aoutput_as_completed_throughput",
            "value": 10.886553091830946,
            "unit": "iter/sec",
            "range": "stddev: 0.0019477833057462229",
            "extra": "mean: 91.85643899999718 msec\nrounds: 11"
          },
          {
            "name": "benchmarks/test_lifecycle_events.py::test_lifecycle_events_throughput",
            "value": 19.430071531406423,
            "unit": "iter/sec",
            "range": "stddev: 0.005246232201823032",
            "extra": "mean: 51.46661443750311 msec\nrounds: 16"
          },
          {
            "name": "benchmarks/test_output_all.py::test_output_all_concurrency[1]",
            "value": 63.99652583537061,
            "unit": "iter/sec",
            "range": "stddev: 0.0003992449927963072",
            "extra": "mean: 15.62584823076918 msec\nrounds: 65"
          },
          {
            "name": "benchmarks/test_output_all.py::test_output_all_concurrency[10]",
            "value": 17.169693553753675,
            "unit": "iter/sec",
            "range": "stddev: 0.001624422676228283",
            "extra": "mean: 58.24215772222551 msec\nrounds: 18"
          },
          {
            "name": "benchmarks/test_output_all.py::test_output_all_concurrency[50]",
            "value": 3.3709680385589715,
            "unit": "iter/sec",
            "range": "stddev: 0.0017775719698565028",
            "extra": "mean: 296.65069159999575 msec\nrounds: 5"
          },
          {
            "name": "benchmarks/test_output_all.py::test_aoutput_all_concurrency[1]",
            "value": 62.477278587917276,
            "unit": "iter/sec",
            "range": "stddev: 0.00035017453482438234",
            "extra": "mean: 16.005818796873683 msec\nrounds: 64"
          },
          {
            "name": "benchmarks/test_output_all.py::test_aoutput_all_concurrency[10]",
            "value": 16.972450572818893,
            "unit": "iter/sec",
            "range": "stddev: 0.0014881142442670033",
            "extra": "mean: 58.919010882346235 msec\nrounds: 17"
          },
          {
            "name": "benchmarks/test_output_all.py::test_aoutput_all_concurrency[50]",
            "value": 3.4161609383152114,
            "unit": "iter/sec",
            "range": "stddev: 0.003206198180964938",
            "extra": "mean: 292.72625560000165 msec\nrounds: 5"
          },
          {
            "name": "benchmarks/test_process_group.py::test_process_group_start_exit",
            "value": 65.81544506764907,
            "unit": "iter/sec",
            "range": "stddev: 0.00027586709634107114",
            "extra": "mean: 15.194001939394925 msec\nrounds: 66"
          },
          {
            "name": "benchmarks/test_pty.py::test_pty_output_relay",
            "value": 50.191919522357,
            "unit": "iter/sec",
            "range": "stddev: 0.00047515742094568535",
            "extra": "mean: 19.923525729167817 msec\nrounds: 48"
          },
          {
            "name": "benchmarks/test_spawn_capture.py::test_spawn_capture_processkit",
            "value": 69.70728301622843,
            "unit": "iter/sec",
            "range": "stddev: 0.00015205818553116354",
            "extra": "mean: 14.34570330000083 msec\nrounds: 70"
          },
          {
            "name": "benchmarks/test_spawn_capture.py::test_spawn_capture_subprocess",
            "value": 68.23483955434405,
            "unit": "iter/sec",
            "range": "stddev: 0.0003395845395336818",
            "extra": "mean: 14.655270042857994 msec\nrounds: 70"
          },
          {
            "name": "benchmarks/test_spawn_capture.py::test_spawn_capture_asyncio_subprocess",
            "value": 67.76704285528466,
            "unit": "iter/sec",
            "range": "stddev: 0.00028691721747270155",
            "extra": "mean: 14.7564355454536 msec\nrounds: 66"
          },
          {
            "name": "benchmarks/test_streaming_throughput.py::test_stdout_lines_throughput",
            "value": 2.3103043434699724,
            "unit": "iter/sec",
            "range": "stddev: 0.024215698391580005",
            "extra": "mean: 432.8434055999935 msec\nrounds: 5"
          },
          {
            "name": "benchmarks/test_supervisor.py::test_live_supervisor_session_restarts",
            "value": 8.765914792240022,
            "unit": "iter/sec",
            "range": "stddev: 0.0021729402441881336",
            "extra": "mean: 114.07822500000167 msec\nrounds: 9"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "dependabot[bot]",
            "username": "dependabot[bot]",
            "email": "49699333+dependabot[bot]@users.noreply.github.com"
          },
          "committer": {
            "name": "Zhelezniakou Anton",
            "username": "ZelAnton",
            "email": "github@zelanton.net"
          },
          "id": "e56827e7c1d0bcfb445cda9595a4cc2f42a7f5a5",
          "message": "Update: Bump the python-dependencies group with 4 updates\n\nBumps the python-dependencies group with 4 updates: [maturin](https://github.com/pyo3/maturin), [ruff](https://github.com/astral-sh/ruff), [hypothesis](https://github.com/HypothesisWorks/hypothesis) and [pytest-benchmark](https://github.com/ionelmc/pytest-benchmark).\n\n\nUpdates `maturin` from 1.14.1 to 1.15.0\n- [Release notes](https://github.com/pyo3/maturin/releases)\n- [Changelog](https://github.com/PyO3/maturin/blob/main/Changelog.md)\n- [Commits](https://github.com/pyo3/maturin/compare/v1.14.1...v1.15.0)\n\nUpdates `ruff` from 0.16.4 to 0.16.5\n- [Release notes](https://github.com/astral-sh/ruff/releases)\n- [Changelog](https://github.com/astral-sh/ruff/blob/main/CHANGELOG.md)\n- [Commits](https://github.com/astral-sh/ruff/compare/0.16.4...0.16.5)\n\nUpdates `hypothesis` from 6.165.10 to 6.167.0\n- [Release notes](https://github.com/HypothesisWorks/hypothesis/releases)\n- [Commits](https://github.com/HypothesisWorks/hypothesis/compare/v6.165.10...v6.167.0)\n\nUpdates `pytest-benchmark` from 5.2.3 to 5.3.0\n- [Release notes](https://github.com/ionelmc/pytest-benchmark/releases)\n- [Changelog](https://github.com/ionelmc/pytest-benchmark/blob/master/CHANGELOG.rst)\n- [Commits](https://github.com/ionelmc/pytest-benchmark/compare/v5.2.3...v5.3.0)\n\n---\nupdated-dependencies:\n- dependency-name: maturin\n  dependency-version: 1.15.0\n  dependency-type: direct:development\n  update-type: version-update:semver-minor\n  dependency-group: python-dependencies\n- dependency-name: ruff\n  dependency-version: 0.16.5\n  dependency-type: direct:development\n  update-type: version-update:semver-patch\n  dependency-group: python-dependencies\n- dependency-name: hypothesis\n  dependency-version: 6.167.0\n  dependency-type: direct:development\n  update-type: version-update:semver-minor\n  dependency-group: python-dependencies\n- dependency-name: pytest-benchmark\n  dependency-version: 5.3.0\n  dependency-type: direct:development\n  update-type: version-update:semver-minor\n  dependency-group: python-dependencies\n...\n\nSigned-off-by: dependabot[bot] <support@github.com>",
          "timestamp": "2026-09-02T05:35:51Z",
          "url": "https://github.com/ZelAnton/processkit-py/commit/e56827e7c1d0bcfb445cda9595a4cc2f42a7f5a5"
        },
        "date": 1789804923008,
        "tool": "pytest",
        "benches": [
          {
            "name": "benchmarks/test_aoutput_as_completed.py::test_aoutput_as_completed_throughput",
            "value": 14.865784729777,
            "unit": "iter/sec",
            "range": "stddev: 0.004241074099219954",
            "extra": "mean: 67.2685645714312 msec\nrounds: 14"
          },
          {
            "name": "benchmarks/test_lifecycle_events.py::test_lifecycle_events_throughput",
            "value": 30.298772599850555,
            "unit": "iter/sec",
            "range": "stddev: 0.0008275464682057603",
            "extra": "mean: 33.00463729032153 msec\nrounds: 31"
          },
          {
            "name": "benchmarks/test_output_all.py::test_output_all_concurrency[1]",
            "value": 85.9978762713228,
            "unit": "iter/sec",
            "range": "stddev: 0.0001337707698385174",
            "extra": "mean: 11.628194129410891 msec\nrounds: 85"
          },
          {
            "name": "benchmarks/test_output_all.py::test_output_all_concurrency[10]",
            "value": 23.45344268379742,
            "unit": "iter/sec",
            "range": "stddev: 0.0010862886595531937",
            "extra": "mean: 42.63766362500121 msec\nrounds: 24"
          },
          {
            "name": "benchmarks/test_output_all.py::test_output_all_concurrency[50]",
            "value": 4.496521400664468,
            "unit": "iter/sec",
            "range": "stddev: 0.001375038890526661",
            "extra": "mean: 222.39413779999495 msec\nrounds: 5"
          },
          {
            "name": "benchmarks/test_output_all.py::test_aoutput_all_concurrency[1]",
            "value": 83.47989809720973,
            "unit": "iter/sec",
            "range": "stddev: 0.0003176985354643969",
            "extra": "mean: 11.978931728396834 msec\nrounds: 81"
          },
          {
            "name": "benchmarks/test_output_all.py::test_aoutput_all_concurrency[10]",
            "value": 23.08374170347825,
            "unit": "iter/sec",
            "range": "stddev: 0.000997239285217862",
            "extra": "mean: 43.32053325000255 msec\nrounds: 24"
          },
          {
            "name": "benchmarks/test_output_all.py::test_aoutput_all_concurrency[50]",
            "value": 4.481324699083705,
            "unit": "iter/sec",
            "range": "stddev: 0.0025743699291231594",
            "extra": "mean: 223.1483026000035 msec\nrounds: 5"
          },
          {
            "name": "benchmarks/test_process_group.py::test_process_group_start_exit",
            "value": 85.62649662542164,
            "unit": "iter/sec",
            "range": "stddev: 0.00017852821178879254",
            "extra": "mean: 11.678627987952858 msec\nrounds: 83"
          },
          {
            "name": "benchmarks/test_pty.py::test_pty_output_relay",
            "value": 60.778359698196375,
            "unit": "iter/sec",
            "range": "stddev: 0.00029967951083320014",
            "extra": "mean: 16.45322455172602 msec\nrounds: 58"
          },
          {
            "name": "benchmarks/test_spawn_capture.py::test_spawn_capture_processkit",
            "value": 85.51526342391155,
            "unit": "iter/sec",
            "range": "stddev: 0.00011956910077544496",
            "extra": "mean: 11.693818857141972 msec\nrounds: 84"
          },
          {
            "name": "benchmarks/test_spawn_capture.py::test_spawn_capture_subprocess",
            "value": 87.12392767932919,
            "unit": "iter/sec",
            "range": "stddev: 0.00009429649199899869",
            "extra": "mean: 11.477903104651439 msec\nrounds: 86"
          },
          {
            "name": "benchmarks/test_spawn_capture.py::test_spawn_capture_asyncio_subprocess",
            "value": 85.80867977670107,
            "unit": "iter/sec",
            "range": "stddev: 0.00009777354211816354",
            "extra": "mean: 11.653832719513789 msec\nrounds: 82"
          },
          {
            "name": "benchmarks/test_streaming_throughput.py::test_stdout_lines_throughput",
            "value": 4.334463711767565,
            "unit": "iter/sec",
            "range": "stddev: 0.0012934226467249046",
            "extra": "mean: 230.70904879999716 msec\nrounds: 5"
          },
          {
            "name": "benchmarks/test_supervisor.py::test_live_supervisor_session_restarts",
            "value": 10.524867869804309,
            "unit": "iter/sec",
            "range": "stddev: 0.001041638243250218",
            "extra": "mean: 95.01306927272553 msec\nrounds: 11"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "dependabot[bot]",
            "username": "dependabot[bot]",
            "email": "49699333+dependabot[bot]@users.noreply.github.com"
          },
          "committer": {
            "name": "Zhelezniakou Anton",
            "username": "ZelAnton",
            "email": "github@zelanton.net"
          },
          "id": "e56827e7c1d0bcfb445cda9595a4cc2f42a7f5a5",
          "message": "Update: Bump the python-dependencies group with 4 updates\n\nBumps the python-dependencies group with 4 updates: [maturin](https://github.com/pyo3/maturin), [ruff](https://github.com/astral-sh/ruff), [hypothesis](https://github.com/HypothesisWorks/hypothesis) and [pytest-benchmark](https://github.com/ionelmc/pytest-benchmark).\n\n\nUpdates `maturin` from 1.14.1 to 1.15.0\n- [Release notes](https://github.com/pyo3/maturin/releases)\n- [Changelog](https://github.com/PyO3/maturin/blob/main/Changelog.md)\n- [Commits](https://github.com/pyo3/maturin/compare/v1.14.1...v1.15.0)\n\nUpdates `ruff` from 0.16.4 to 0.16.5\n- [Release notes](https://github.com/astral-sh/ruff/releases)\n- [Changelog](https://github.com/astral-sh/ruff/blob/main/CHANGELOG.md)\n- [Commits](https://github.com/astral-sh/ruff/compare/0.16.4...0.16.5)\n\nUpdates `hypothesis` from 6.165.10 to 6.167.0\n- [Release notes](https://github.com/HypothesisWorks/hypothesis/releases)\n- [Commits](https://github.com/HypothesisWorks/hypothesis/compare/v6.165.10...v6.167.0)\n\nUpdates `pytest-benchmark` from 5.2.3 to 5.3.0\n- [Release notes](https://github.com/ionelmc/pytest-benchmark/releases)\n- [Changelog](https://github.com/ionelmc/pytest-benchmark/blob/master/CHANGELOG.rst)\n- [Commits](https://github.com/ionelmc/pytest-benchmark/compare/v5.2.3...v5.3.0)\n\n---\nupdated-dependencies:\n- dependency-name: maturin\n  dependency-version: 1.15.0\n  dependency-type: direct:development\n  update-type: version-update:semver-minor\n  dependency-group: python-dependencies\n- dependency-name: ruff\n  dependency-version: 0.16.5\n  dependency-type: direct:development\n  update-type: version-update:semver-patch\n  dependency-group: python-dependencies\n- dependency-name: hypothesis\n  dependency-version: 6.167.0\n  dependency-type: direct:development\n  update-type: version-update:semver-minor\n  dependency-group: python-dependencies\n- dependency-name: pytest-benchmark\n  dependency-version: 5.3.0\n  dependency-type: direct:development\n  update-type: version-update:semver-minor\n  dependency-group: python-dependencies\n...\n\nSigned-off-by: dependabot[bot] <support@github.com>",
          "timestamp": "2026-09-02T05:35:51Z",
          "url": "https://github.com/ZelAnton/processkit-py/commit/e56827e7c1d0bcfb445cda9595a4cc2f42a7f5a5"
        },
        "date": 1789893260604,
        "tool": "pytest",
        "benches": [
          {
            "name": "benchmarks/test_aoutput_as_completed.py::test_aoutput_as_completed_throughput",
            "value": 14.75142676119285,
            "unit": "iter/sec",
            "range": "stddev: 0.003949473842646495",
            "extra": "mean: 67.790052866665 msec\nrounds: 15"
          },
          {
            "name": "benchmarks/test_lifecycle_events.py::test_lifecycle_events_throughput",
            "value": 30.31749653731809,
            "unit": "iter/sec",
            "range": "stddev: 0.0011222741338067375",
            "extra": "mean: 32.98425378787759 msec\nrounds: 33"
          },
          {
            "name": "benchmarks/test_output_all.py::test_output_all_concurrency[1]",
            "value": 86.13654586091839,
            "unit": "iter/sec",
            "range": "stddev: 0.00011423209396853151",
            "extra": "mean: 11.6094741204815 msec\nrounds: 83"
          },
          {
            "name": "benchmarks/test_output_all.py::test_output_all_concurrency[10]",
            "value": 23.477211991168303,
            "unit": "iter/sec",
            "range": "stddev: 0.0012835871342846605",
            "extra": "mean: 42.59449547826129 msec\nrounds: 23"
          },
          {
            "name": "benchmarks/test_output_all.py::test_output_all_concurrency[50]",
            "value": 4.502131897218665,
            "unit": "iter/sec",
            "range": "stddev: 0.0024731132777882476",
            "extra": "mean: 222.11699319999525 msec\nrounds: 5"
          },
          {
            "name": "benchmarks/test_output_all.py::test_aoutput_all_concurrency[1]",
            "value": 84.26730007046956,
            "unit": "iter/sec",
            "range": "stddev: 0.00013086856839261688",
            "extra": "mean: 11.866999407406405 msec\nrounds: 81"
          },
          {
            "name": "benchmarks/test_output_all.py::test_aoutput_all_concurrency[10]",
            "value": 23.16516853677064,
            "unit": "iter/sec",
            "range": "stddev: 0.0013826437155674914",
            "extra": "mean: 43.168259208331484 msec\nrounds: 24"
          },
          {
            "name": "benchmarks/test_output_all.py::test_aoutput_all_concurrency[50]",
            "value": 4.221249490997545,
            "unit": "iter/sec",
            "range": "stddev: 0.021468925793165727",
            "extra": "mean: 236.89668239999833 msec\nrounds: 5"
          },
          {
            "name": "benchmarks/test_process_group.py::test_process_group_start_exit",
            "value": 86.39229164590324,
            "unit": "iter/sec",
            "range": "stddev: 0.0001425428409804506",
            "extra": "mean: 11.575106771084483 msec\nrounds: 83"
          },
          {
            "name": "benchmarks/test_pty.py::test_pty_output_relay",
            "value": 60.618308671517774,
            "unit": "iter/sec",
            "range": "stddev: 0.00027835212223286797",
            "extra": "mean: 16.49666613792974 msec\nrounds: 58"
          },
          {
            "name": "benchmarks/test_spawn_capture.py::test_spawn_capture_processkit",
            "value": 85.61804910504596,
            "unit": "iter/sec",
            "range": "stddev: 0.00012422424397287202",
            "extra": "mean: 11.679780261905833 msec\nrounds: 84"
          },
          {
            "name": "benchmarks/test_spawn_capture.py::test_spawn_capture_subprocess",
            "value": 86.7382015105354,
            "unit": "iter/sec",
            "range": "stddev: 0.00010501723130398253",
            "extra": "mean: 11.528945523254109 msec\nrounds: 86"
          },
          {
            "name": "benchmarks/test_spawn_capture.py::test_spawn_capture_asyncio_subprocess",
            "value": 85.17270511490136,
            "unit": "iter/sec",
            "range": "stddev: 0.0000947279892448515",
            "extra": "mean: 11.740850530119484 msec\nrounds: 83"
          },
          {
            "name": "benchmarks/test_streaming_throughput.py::test_stdout_lines_throughput",
            "value": 4.3284341524305585,
            "unit": "iter/sec",
            "range": "stddev: 0.0029053434807670125",
            "extra": "mean: 231.0304292000069 msec\nrounds: 5"
          },
          {
            "name": "benchmarks/test_supervisor.py::test_live_supervisor_session_restarts",
            "value": 10.618342053982913,
            "unit": "iter/sec",
            "range": "stddev: 0.0004428319887894447",
            "extra": "mean: 94.17666100000072 msec\nrounds: 11"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "dependabot[bot]",
            "username": "dependabot[bot]",
            "email": "49699333+dependabot[bot]@users.noreply.github.com"
          },
          "committer": {
            "name": "Zhelezniakou Anton",
            "username": "ZelAnton",
            "email": "github@zelanton.net"
          },
          "id": "e56827e7c1d0bcfb445cda9595a4cc2f42a7f5a5",
          "message": "Update: Bump the python-dependencies group with 4 updates\n\nBumps the python-dependencies group with 4 updates: [maturin](https://github.com/pyo3/maturin), [ruff](https://github.com/astral-sh/ruff), [hypothesis](https://github.com/HypothesisWorks/hypothesis) and [pytest-benchmark](https://github.com/ionelmc/pytest-benchmark).\n\n\nUpdates `maturin` from 1.14.1 to 1.15.0\n- [Release notes](https://github.com/pyo3/maturin/releases)\n- [Changelog](https://github.com/PyO3/maturin/blob/main/Changelog.md)\n- [Commits](https://github.com/pyo3/maturin/compare/v1.14.1...v1.15.0)\n\nUpdates `ruff` from 0.16.4 to 0.16.5\n- [Release notes](https://github.com/astral-sh/ruff/releases)\n- [Changelog](https://github.com/astral-sh/ruff/blob/main/CHANGELOG.md)\n- [Commits](https://github.com/astral-sh/ruff/compare/0.16.4...0.16.5)\n\nUpdates `hypothesis` from 6.165.10 to 6.167.0\n- [Release notes](https://github.com/HypothesisWorks/hypothesis/releases)\n- [Commits](https://github.com/HypothesisWorks/hypothesis/compare/v6.165.10...v6.167.0)\n\nUpdates `pytest-benchmark` from 5.2.3 to 5.3.0\n- [Release notes](https://github.com/ionelmc/pytest-benchmark/releases)\n- [Changelog](https://github.com/ionelmc/pytest-benchmark/blob/master/CHANGELOG.rst)\n- [Commits](https://github.com/ionelmc/pytest-benchmark/compare/v5.2.3...v5.3.0)\n\n---\nupdated-dependencies:\n- dependency-name: maturin\n  dependency-version: 1.15.0\n  dependency-type: direct:development\n  update-type: version-update:semver-minor\n  dependency-group: python-dependencies\n- dependency-name: ruff\n  dependency-version: 0.16.5\n  dependency-type: direct:development\n  update-type: version-update:semver-patch\n  dependency-group: python-dependencies\n- dependency-name: hypothesis\n  dependency-version: 6.167.0\n  dependency-type: direct:development\n  update-type: version-update:semver-minor\n  dependency-group: python-dependencies\n- dependency-name: pytest-benchmark\n  dependency-version: 5.3.0\n  dependency-type: direct:development\n  update-type: version-update:semver-minor\n  dependency-group: python-dependencies\n...\n\nSigned-off-by: dependabot[bot] <support@github.com>",
          "timestamp": "2026-09-02T05:35:51Z",
          "url": "https://github.com/ZelAnton/processkit-py/commit/e56827e7c1d0bcfb445cda9595a4cc2f42a7f5a5"
        },
        "date": 1789980915562,
        "tool": "pytest",
        "benches": [
          {
            "name": "benchmarks/test_aoutput_as_completed.py::test_aoutput_as_completed_throughput",
            "value": 11.071248047150469,
            "unit": "iter/sec",
            "range": "stddev: 0.0058658718687150165",
            "extra": "mean: 90.32405341666798 msec\nrounds: 12"
          },
          {
            "name": "benchmarks/test_lifecycle_events.py::test_lifecycle_events_throughput",
            "value": 19.056606909735528,
            "unit": "iter/sec",
            "range": "stddev: 0.005154974657820296",
            "extra": "mean: 52.47523888888771 msec\nrounds: 18"
          },
          {
            "name": "benchmarks/test_output_all.py::test_output_all_concurrency[1]",
            "value": 63.27021773595565,
            "unit": "iter/sec",
            "range": "stddev: 0.0003504348129328322",
            "extra": "mean: 15.805224571429171 msec\nrounds: 63"
          },
          {
            "name": "benchmarks/test_output_all.py::test_output_all_concurrency[10]",
            "value": 17.16753368219621,
            "unit": "iter/sec",
            "range": "stddev: 0.0015173811725364029",
            "extra": "mean: 58.24948525000195 msec\nrounds: 16"
          },
          {
            "name": "benchmarks/test_output_all.py::test_output_all_concurrency[50]",
            "value": 3.390390984926449,
            "unit": "iter/sec",
            "range": "stddev: 0.0027201774579665183",
            "extra": "mean: 294.9512326000047 msec\nrounds: 5"
          },
          {
            "name": "benchmarks/test_output_all.py::test_aoutput_all_concurrency[1]",
            "value": 61.977604300203375,
            "unit": "iter/sec",
            "range": "stddev: 0.0004421270820559408",
            "extra": "mean: 16.134860507938647 msec\nrounds: 63"
          },
          {
            "name": "benchmarks/test_output_all.py::test_aoutput_all_concurrency[10]",
            "value": 17.150903579108792,
            "unit": "iter/sec",
            "range": "stddev: 0.0009809863873295383",
            "extra": "mean: 58.305965944446335 msec\nrounds: 18"
          },
          {
            "name": "benchmarks/test_output_all.py::test_aoutput_all_concurrency[50]",
            "value": 3.382302507464894,
            "unit": "iter/sec",
            "range": "stddev: 0.002586701349560104",
            "extra": "mean: 295.6565823999938 msec\nrounds: 5"
          },
          {
            "name": "benchmarks/test_process_group.py::test_process_group_start_exit",
            "value": 64.99371338459778,
            "unit": "iter/sec",
            "range": "stddev: 0.00041523798812867653",
            "extra": "mean: 15.386103484848428 msec\nrounds: 66"
          },
          {
            "name": "benchmarks/test_pty.py::test_pty_output_relay",
            "value": 44.45614494255202,
            "unit": "iter/sec",
            "range": "stddev: 0.0007768675501182222",
            "extra": "mean: 22.494078181818043 msec\nrounds: 44"
          },
          {
            "name": "benchmarks/test_spawn_capture.py::test_spawn_capture_processkit",
            "value": 62.727751003565906,
            "unit": "iter/sec",
            "range": "stddev: 0.0006249336149246041",
            "extra": "mean: 15.941907433332858 msec\nrounds: 60"
          },
          {
            "name": "benchmarks/test_spawn_capture.py::test_spawn_capture_subprocess",
            "value": 65.59411091954743,
            "unit": "iter/sec",
            "range": "stddev: 0.0004554618059606826",
            "extra": "mean: 15.245271046154148 msec\nrounds: 65"
          },
          {
            "name": "benchmarks/test_spawn_capture.py::test_spawn_capture_asyncio_subprocess",
            "value": 63.39822538568023,
            "unit": "iter/sec",
            "range": "stddev: 0.0006545262817707191",
            "extra": "mean: 15.773312169489687 msec\nrounds: 59"
          },
          {
            "name": "benchmarks/test_streaming_throughput.py::test_stdout_lines_throughput",
            "value": 2.573428953045711,
            "unit": "iter/sec",
            "range": "stddev: 0.0536797479292724",
            "extra": "mean: 388.5865972000033 msec\nrounds: 5"
          },
          {
            "name": "benchmarks/test_supervisor.py::test_live_supervisor_session_restarts",
            "value": 8.19263268039196,
            "unit": "iter/sec",
            "range": "stddev: 0.0015553530629927007",
            "extra": "mean: 122.06088555555222 msec\nrounds: 9"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "dependabot[bot]",
            "username": "dependabot[bot]",
            "email": "49699333+dependabot[bot]@users.noreply.github.com"
          },
          "committer": {
            "name": "Zhelezniakou Anton",
            "username": "ZelAnton",
            "email": "github@zelanton.net"
          },
          "id": "e56827e7c1d0bcfb445cda9595a4cc2f42a7f5a5",
          "message": "Update: Bump the python-dependencies group with 4 updates\n\nBumps the python-dependencies group with 4 updates: [maturin](https://github.com/pyo3/maturin), [ruff](https://github.com/astral-sh/ruff), [hypothesis](https://github.com/HypothesisWorks/hypothesis) and [pytest-benchmark](https://github.com/ionelmc/pytest-benchmark).\n\n\nUpdates `maturin` from 1.14.1 to 1.15.0\n- [Release notes](https://github.com/pyo3/maturin/releases)\n- [Changelog](https://github.com/PyO3/maturin/blob/main/Changelog.md)\n- [Commits](https://github.com/pyo3/maturin/compare/v1.14.1...v1.15.0)\n\nUpdates `ruff` from 0.16.4 to 0.16.5\n- [Release notes](https://github.com/astral-sh/ruff/releases)\n- [Changelog](https://github.com/astral-sh/ruff/blob/main/CHANGELOG.md)\n- [Commits](https://github.com/astral-sh/ruff/compare/0.16.4...0.16.5)\n\nUpdates `hypothesis` from 6.165.10 to 6.167.0\n- [Release notes](https://github.com/HypothesisWorks/hypothesis/releases)\n- [Commits](https://github.com/HypothesisWorks/hypothesis/compare/v6.165.10...v6.167.0)\n\nUpdates `pytest-benchmark` from 5.2.3 to 5.3.0\n- [Release notes](https://github.com/ionelmc/pytest-benchmark/releases)\n- [Changelog](https://github.com/ionelmc/pytest-benchmark/blob/master/CHANGELOG.rst)\n- [Commits](https://github.com/ionelmc/pytest-benchmark/compare/v5.2.3...v5.3.0)\n\n---\nupdated-dependencies:\n- dependency-name: maturin\n  dependency-version: 1.15.0\n  dependency-type: direct:development\n  update-type: version-update:semver-minor\n  dependency-group: python-dependencies\n- dependency-name: ruff\n  dependency-version: 0.16.5\n  dependency-type: direct:development\n  update-type: version-update:semver-patch\n  dependency-group: python-dependencies\n- dependency-name: hypothesis\n  dependency-version: 6.167.0\n  dependency-type: direct:development\n  update-type: version-update:semver-minor\n  dependency-group: python-dependencies\n- dependency-name: pytest-benchmark\n  dependency-version: 5.3.0\n  dependency-type: direct:development\n  update-type: version-update:semver-minor\n  dependency-group: python-dependencies\n...\n\nSigned-off-by: dependabot[bot] <support@github.com>",
          "timestamp": "2026-09-02T05:35:51Z",
          "url": "https://github.com/ZelAnton/processkit-py/commit/e56827e7c1d0bcfb445cda9595a4cc2f42a7f5a5"
        },
        "date": 1790065902705,
        "tool": "pytest",
        "benches": [
          {
            "name": "benchmarks/test_aoutput_as_completed.py::test_aoutput_as_completed_throughput",
            "value": 10.923979210287774,
            "unit": "iter/sec",
            "range": "stddev: 0.007638519057799335",
            "extra": "mean: 91.54173408333104 msec\nrounds: 12"
          },
          {
            "name": "benchmarks/test_lifecycle_events.py::test_lifecycle_events_throughput",
            "value": 19.01736943619036,
            "unit": "iter/sec",
            "range": "stddev: 0.00569444375345052",
            "extra": "mean: 52.58350811111572 msec\nrounds: 18"
          },
          {
            "name": "benchmarks/test_output_all.py::test_output_all_concurrency[1]",
            "value": 67.80776253960137,
            "unit": "iter/sec",
            "range": "stddev: 0.00020048684310338682",
            "extra": "mean: 14.747574061538689 msec\nrounds: 65"
          },
          {
            "name": "benchmarks/test_output_all.py::test_output_all_concurrency[10]",
            "value": 17.49184840507721,
            "unit": "iter/sec",
            "range": "stddev: 0.0033911190461310197",
            "extra": "mean: 57.16948699999815 msec\nrounds: 19"
          },
          {
            "name": "benchmarks/test_output_all.py::test_output_all_concurrency[50]",
            "value": 3.441092034245901,
            "unit": "iter/sec",
            "range": "stddev: 0.0021314981572849554",
            "extra": "mean: 290.6054212000015 msec\nrounds: 5"
          },
          {
            "name": "benchmarks/test_output_all.py::test_aoutput_all_concurrency[1]",
            "value": 65.89418737748366,
            "unit": "iter/sec",
            "range": "stddev: 0.0004927009493451434",
            "extra": "mean: 15.17584539393993 msec\nrounds: 66"
          },
          {
            "name": "benchmarks/test_output_all.py::test_aoutput_all_concurrency[10]",
            "value": 17.679723169400248,
            "unit": "iter/sec",
            "range": "stddev: 0.0007068518653817364",
            "extra": "mean: 56.56197161111562 msec\nrounds: 18"
          },
          {
            "name": "benchmarks/test_output_all.py::test_aoutput_all_concurrency[50]",
            "value": 3.433659870770247,
            "unit": "iter/sec",
            "range": "stddev: 0.0020242941291953483",
            "extra": "mean: 291.2344372000007 msec\nrounds: 5"
          },
          {
            "name": "benchmarks/test_process_group.py::test_process_group_start_exit",
            "value": 67.84346264875325,
            "unit": "iter/sec",
            "range": "stddev: 0.0003348670089528076",
            "extra": "mean: 14.739813696970506 msec\nrounds: 66"
          },
          {
            "name": "benchmarks/test_pty.py::test_pty_output_relay",
            "value": 47.35067443701386,
            "unit": "iter/sec",
            "range": "stddev: 0.0004759211149242347",
            "extra": "mean: 21.119023369565852 msec\nrounds: 46"
          },
          {
            "name": "benchmarks/test_spawn_capture.py::test_spawn_capture_processkit",
            "value": 68.12674281744545,
            "unit": "iter/sec",
            "range": "stddev: 0.00021976541950953098",
            "extra": "mean: 14.678523567164092 msec\nrounds: 67"
          },
          {
            "name": "benchmarks/test_spawn_capture.py::test_spawn_capture_subprocess",
            "value": 68.6322965004797,
            "unit": "iter/sec",
            "range": "stddev: 0.00026145035729871767",
            "extra": "mean: 14.570399811596143 msec\nrounds: 69"
          },
          {
            "name": "benchmarks/test_spawn_capture.py::test_spawn_capture_asyncio_subprocess",
            "value": 66.54536206719301,
            "unit": "iter/sec",
            "range": "stddev: 0.0002677505346778393",
            "extra": "mean: 15.02734328788034 msec\nrounds: 66"
          },
          {
            "name": "benchmarks/test_streaming_throughput.py::test_stdout_lines_throughput",
            "value": 2.610673314394721,
            "unit": "iter/sec",
            "range": "stddev: 0.04007920059530539",
            "extra": "mean: 383.0429469999956 msec\nrounds: 5"
          },
          {
            "name": "benchmarks/test_supervisor.py::test_live_supervisor_session_restarts",
            "value": 8.555677983821612,
            "unit": "iter/sec",
            "range": "stddev: 0.0013037764541113056",
            "extra": "mean: 116.88144433333667 msec\nrounds: 9"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "dependabot[bot]",
            "username": "dependabot[bot]",
            "email": "49699333+dependabot[bot]@users.noreply.github.com"
          },
          "committer": {
            "name": "Zhelezniakou Anton",
            "username": "ZelAnton",
            "email": "github@zelanton.net"
          },
          "id": "e56827e7c1d0bcfb445cda9595a4cc2f42a7f5a5",
          "message": "Update: Bump the python-dependencies group with 4 updates\n\nBumps the python-dependencies group with 4 updates: [maturin](https://github.com/pyo3/maturin), [ruff](https://github.com/astral-sh/ruff), [hypothesis](https://github.com/HypothesisWorks/hypothesis) and [pytest-benchmark](https://github.com/ionelmc/pytest-benchmark).\n\n\nUpdates `maturin` from 1.14.1 to 1.15.0\n- [Release notes](https://github.com/pyo3/maturin/releases)\n- [Changelog](https://github.com/PyO3/maturin/blob/main/Changelog.md)\n- [Commits](https://github.com/pyo3/maturin/compare/v1.14.1...v1.15.0)\n\nUpdates `ruff` from 0.16.4 to 0.16.5\n- [Release notes](https://github.com/astral-sh/ruff/releases)\n- [Changelog](https://github.com/astral-sh/ruff/blob/main/CHANGELOG.md)\n- [Commits](https://github.com/astral-sh/ruff/compare/0.16.4...0.16.5)\n\nUpdates `hypothesis` from 6.165.10 to 6.167.0\n- [Release notes](https://github.com/HypothesisWorks/hypothesis/releases)\n- [Commits](https://github.com/HypothesisWorks/hypothesis/compare/v6.165.10...v6.167.0)\n\nUpdates `pytest-benchmark` from 5.2.3 to 5.3.0\n- [Release notes](https://github.com/ionelmc/pytest-benchmark/releases)\n- [Changelog](https://github.com/ionelmc/pytest-benchmark/blob/master/CHANGELOG.rst)\n- [Commits](https://github.com/ionelmc/pytest-benchmark/compare/v5.2.3...v5.3.0)\n\n---\nupdated-dependencies:\n- dependency-name: maturin\n  dependency-version: 1.15.0\n  dependency-type: direct:development\n  update-type: version-update:semver-minor\n  dependency-group: python-dependencies\n- dependency-name: ruff\n  dependency-version: 0.16.5\n  dependency-type: direct:development\n  update-type: version-update:semver-patch\n  dependency-group: python-dependencies\n- dependency-name: hypothesis\n  dependency-version: 6.167.0\n  dependency-type: direct:development\n  update-type: version-update:semver-minor\n  dependency-group: python-dependencies\n- dependency-name: pytest-benchmark\n  dependency-version: 5.3.0\n  dependency-type: direct:development\n  update-type: version-update:semver-minor\n  dependency-group: python-dependencies\n...\n\nSigned-off-by: dependabot[bot] <support@github.com>",
          "timestamp": "2026-09-02T05:35:51Z",
          "url": "https://github.com/ZelAnton/processkit-py/commit/e56827e7c1d0bcfb445cda9595a4cc2f42a7f5a5"
        },
        "date": 1790152434251,
        "tool": "pytest",
        "benches": [
          {
            "name": "benchmarks/test_aoutput_as_completed.py::test_aoutput_as_completed_throughput",
            "value": 11.220470460244934,
            "unit": "iter/sec",
            "range": "stddev: 0.003515186542089975",
            "extra": "mean: 89.1228227499982 msec\nrounds: 12"
          },
          {
            "name": "benchmarks/test_lifecycle_events.py::test_lifecycle_events_throughput",
            "value": 18.378918605993885,
            "unit": "iter/sec",
            "range": "stddev: 0.004634514257276801",
            "extra": "mean: 54.41016533333314 msec\nrounds: 18"
          },
          {
            "name": "benchmarks/test_output_all.py::test_output_all_concurrency[1]",
            "value": 63.981044601684474,
            "unit": "iter/sec",
            "range": "stddev: 0.0005116213086563542",
            "extra": "mean: 15.629629153845862 msec\nrounds: 65"
          },
          {
            "name": "benchmarks/test_output_all.py::test_output_all_concurrency[10]",
            "value": 17.268599702476948,
            "unit": "iter/sec",
            "range": "stddev: 0.002461742047291623",
            "extra": "mean: 57.908574941172766 msec\nrounds: 17"
          },
          {
            "name": "benchmarks/test_output_all.py::test_output_all_concurrency[50]",
            "value": 3.3868007683526233,
            "unit": "iter/sec",
            "range": "stddev: 0.0014571695058309727",
            "extra": "mean: 295.26389900000254 msec\nrounds: 5"
          },
          {
            "name": "benchmarks/test_output_all.py::test_aoutput_all_concurrency[1]",
            "value": 62.41403624578677,
            "unit": "iter/sec",
            "range": "stddev: 0.0006327463062607814",
            "extra": "mean: 16.0220370312536 msec\nrounds: 64"
          },
          {
            "name": "benchmarks/test_output_all.py::test_aoutput_all_concurrency[10]",
            "value": 16.64465592054268,
            "unit": "iter/sec",
            "range": "stddev: 0.0015459117658510567",
            "extra": "mean: 60.07934347058561 msec\nrounds: 17"
          },
          {
            "name": "benchmarks/test_output_all.py::test_aoutput_all_concurrency[50]",
            "value": 3.326422522005133,
            "unit": "iter/sec",
            "range": "stddev: 0.0023920079310201553",
            "extra": "mean: 300.6232651999994 msec\nrounds: 5"
          },
          {
            "name": "benchmarks/test_process_group.py::test_process_group_start_exit",
            "value": 64.56910365825831,
            "unit": "iter/sec",
            "range": "stddev: 0.0004006007008297109",
            "extra": "mean: 15.487283287880999 msec\nrounds: 66"
          },
          {
            "name": "benchmarks/test_pty.py::test_pty_output_relay",
            "value": 44.33387044728622,
            "unit": "iter/sec",
            "range": "stddev: 0.0009703093820558009",
            "extra": "mean: 22.55611770213066 msec\nrounds: 47"
          },
          {
            "name": "benchmarks/test_spawn_capture.py::test_spawn_capture_processkit",
            "value": 63.2386267209484,
            "unit": "iter/sec",
            "range": "stddev: 0.00038695230847881354",
            "extra": "mean: 15.813120111109882 msec\nrounds: 63"
          },
          {
            "name": "benchmarks/test_spawn_capture.py::test_spawn_capture_subprocess",
            "value": 65.58196969258697,
            "unit": "iter/sec",
            "range": "stddev: 0.000488896399092701",
            "extra": "mean: 15.248093411763364 msec\nrounds: 68"
          },
          {
            "name": "benchmarks/test_spawn_capture.py::test_spawn_capture_asyncio_subprocess",
            "value": 61.71424873611934,
            "unit": "iter/sec",
            "range": "stddev: 0.00042813652200594007",
            "extra": "mean: 16.203713412697393 msec\nrounds: 63"
          },
          {
            "name": "benchmarks/test_streaming_throughput.py::test_stdout_lines_throughput",
            "value": 2.474473810691325,
            "unit": "iter/sec",
            "range": "stddev: 0.03763321402547664",
            "extra": "mean: 404.1263219999962 msec\nrounds: 5"
          },
          {
            "name": "benchmarks/test_supervisor.py::test_live_supervisor_session_restarts",
            "value": 8.204016026643854,
            "unit": "iter/sec",
            "range": "stddev: 0.0015003329733957772",
            "extra": "mean: 121.89152199999853 msec\nrounds: 8"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "dependabot[bot]",
            "username": "dependabot[bot]",
            "email": "49699333+dependabot[bot]@users.noreply.github.com"
          },
          "committer": {
            "name": "Zhelezniakou Anton",
            "username": "ZelAnton",
            "email": "github@zelanton.net"
          },
          "id": "e56827e7c1d0bcfb445cda9595a4cc2f42a7f5a5",
          "message": "Update: Bump the python-dependencies group with 4 updates\n\nBumps the python-dependencies group with 4 updates: [maturin](https://github.com/pyo3/maturin), [ruff](https://github.com/astral-sh/ruff), [hypothesis](https://github.com/HypothesisWorks/hypothesis) and [pytest-benchmark](https://github.com/ionelmc/pytest-benchmark).\n\n\nUpdates `maturin` from 1.14.1 to 1.15.0\n- [Release notes](https://github.com/pyo3/maturin/releases)\n- [Changelog](https://github.com/PyO3/maturin/blob/main/Changelog.md)\n- [Commits](https://github.com/pyo3/maturin/compare/v1.14.1...v1.15.0)\n\nUpdates `ruff` from 0.16.4 to 0.16.5\n- [Release notes](https://github.com/astral-sh/ruff/releases)\n- [Changelog](https://github.com/astral-sh/ruff/blob/main/CHANGELOG.md)\n- [Commits](https://github.com/astral-sh/ruff/compare/0.16.4...0.16.5)\n\nUpdates `hypothesis` from 6.165.10 to 6.167.0\n- [Release notes](https://github.com/HypothesisWorks/hypothesis/releases)\n- [Commits](https://github.com/HypothesisWorks/hypothesis/compare/v6.165.10...v6.167.0)\n\nUpdates `pytest-benchmark` from 5.2.3 to 5.3.0\n- [Release notes](https://github.com/ionelmc/pytest-benchmark/releases)\n- [Changelog](https://github.com/ionelmc/pytest-benchmark/blob/master/CHANGELOG.rst)\n- [Commits](https://github.com/ionelmc/pytest-benchmark/compare/v5.2.3...v5.3.0)\n\n---\nupdated-dependencies:\n- dependency-name: maturin\n  dependency-version: 1.15.0\n  dependency-type: direct:development\n  update-type: version-update:semver-minor\n  dependency-group: python-dependencies\n- dependency-name: ruff\n  dependency-version: 0.16.5\n  dependency-type: direct:development\n  update-type: version-update:semver-patch\n  dependency-group: python-dependencies\n- dependency-name: hypothesis\n  dependency-version: 6.167.0\n  dependency-type: direct:development\n  update-type: version-update:semver-minor\n  dependency-group: python-dependencies\n- dependency-name: pytest-benchmark\n  dependency-version: 5.3.0\n  dependency-type: direct:development\n  update-type: version-update:semver-minor\n  dependency-group: python-dependencies\n...\n\nSigned-off-by: dependabot[bot] <support@github.com>",
          "timestamp": "2026-09-02T05:35:51Z",
          "url": "https://github.com/ZelAnton/processkit-py/commit/e56827e7c1d0bcfb445cda9595a4cc2f42a7f5a5"
        },
        "date": 1790238391526,
        "tool": "pytest",
        "benches": [
          {
            "name": "benchmarks/test_aoutput_as_completed.py::test_aoutput_as_completed_throughput",
            "value": 13.94035151650199,
            "unit": "iter/sec",
            "range": "stddev: 0.003789675278681659",
            "extra": "mean: 71.73420260000209 msec\nrounds: 15"
          },
          {
            "name": "benchmarks/test_lifecycle_events.py::test_lifecycle_events_throughput",
            "value": 29.144666382124644,
            "unit": "iter/sec",
            "range": "stddev: 0.001049142231938662",
            "extra": "mean: 34.31159536666826 msec\nrounds: 30"
          },
          {
            "name": "benchmarks/test_output_all.py::test_output_all_concurrency[1]",
            "value": 81.56133714278143,
            "unit": "iter/sec",
            "range": "stddev: 0.0003210321998192771",
            "extra": "mean: 12.260711202532129 msec\nrounds: 79"
          },
          {
            "name": "benchmarks/test_output_all.py::test_output_all_concurrency[10]",
            "value": 22.29933158722968,
            "unit": "iter/sec",
            "range": "stddev: 0.0012720805621559109",
            "extra": "mean: 44.84439347826359 msec\nrounds: 23"
          },
          {
            "name": "benchmarks/test_output_all.py::test_output_all_concurrency[50]",
            "value": 4.288917182894652,
            "unit": "iter/sec",
            "range": "stddev: 0.0026462982743061855",
            "extra": "mean: 233.15908359999753 msec\nrounds: 5"
          },
          {
            "name": "benchmarks/test_output_all.py::test_aoutput_all_concurrency[1]",
            "value": 81.59662748835903,
            "unit": "iter/sec",
            "range": "stddev: 0.0002167188077752371",
            "extra": "mean: 12.255408474359614 msec\nrounds: 78"
          },
          {
            "name": "benchmarks/test_output_all.py::test_aoutput_all_concurrency[10]",
            "value": 22.16994690116503,
            "unit": "iter/sec",
            "range": "stddev: 0.0021901640839675574",
            "extra": "mean: 45.10610713043476 msec\nrounds: 23"
          },
          {
            "name": "benchmarks/test_output_all.py::test_aoutput_all_concurrency[50]",
            "value": 4.270720694409546,
            "unit": "iter/sec",
            "range": "stddev: 0.004625908107956343",
            "extra": "mean: 234.15251700000397 msec\nrounds: 5"
          },
          {
            "name": "benchmarks/test_process_group.py::test_process_group_start_exit",
            "value": 81.98716963146306,
            "unit": "iter/sec",
            "range": "stddev: 0.00045678828483225643",
            "extra": "mean: 12.19703039506128 msec\nrounds: 81"
          },
          {
            "name": "benchmarks/test_pty.py::test_pty_output_relay",
            "value": 57.703159196134315,
            "unit": "iter/sec",
            "range": "stddev: 0.0006247590987271373",
            "extra": "mean: 17.330073672413285 msec\nrounds: 58"
          },
          {
            "name": "benchmarks/test_spawn_capture.py::test_spawn_capture_processkit",
            "value": 82.4242646987809,
            "unit": "iter/sec",
            "range": "stddev: 0.00012994373711605172",
            "extra": "mean: 12.132349662499209 msec\nrounds: 80"
          },
          {
            "name": "benchmarks/test_spawn_capture.py::test_spawn_capture_subprocess",
            "value": 84.88954700402773,
            "unit": "iter/sec",
            "range": "stddev: 0.00012896680219873954",
            "extra": "mean: 11.780013385541487 msec\nrounds: 83"
          },
          {
            "name": "benchmarks/test_spawn_capture.py::test_spawn_capture_asyncio_subprocess",
            "value": 83.77250310387551,
            "unit": "iter/sec",
            "range": "stddev: 0.0001403060474702711",
            "extra": "mean: 11.937091085365191 msec\nrounds: 82"
          },
          {
            "name": "benchmarks/test_streaming_throughput.py::test_stdout_lines_throughput",
            "value": 4.262992324691987,
            "unit": "iter/sec",
            "range": "stddev: 0.002501265719588907",
            "extra": "mean: 234.57701160000397 msec\nrounds: 5"
          },
          {
            "name": "benchmarks/test_supervisor.py::test_live_supervisor_session_restarts",
            "value": 10.201212640960701,
            "unit": "iter/sec",
            "range": "stddev: 0.0003411583226722719",
            "extra": "mean: 98.02756154545023 msec\nrounds: 11"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "dependabot[bot]",
            "username": "dependabot[bot]",
            "email": "49699333+dependabot[bot]@users.noreply.github.com"
          },
          "committer": {
            "name": "Zhelezniakou Anton",
            "username": "ZelAnton",
            "email": "github@zelanton.net"
          },
          "id": "e56827e7c1d0bcfb445cda9595a4cc2f42a7f5a5",
          "message": "Update: Bump the python-dependencies group with 4 updates\n\nBumps the python-dependencies group with 4 updates: [maturin](https://github.com/pyo3/maturin), [ruff](https://github.com/astral-sh/ruff), [hypothesis](https://github.com/HypothesisWorks/hypothesis) and [pytest-benchmark](https://github.com/ionelmc/pytest-benchmark).\n\n\nUpdates `maturin` from 1.14.1 to 1.15.0\n- [Release notes](https://github.com/pyo3/maturin/releases)\n- [Changelog](https://github.com/PyO3/maturin/blob/main/Changelog.md)\n- [Commits](https://github.com/pyo3/maturin/compare/v1.14.1...v1.15.0)\n\nUpdates `ruff` from 0.16.4 to 0.16.5\n- [Release notes](https://github.com/astral-sh/ruff/releases)\n- [Changelog](https://github.com/astral-sh/ruff/blob/main/CHANGELOG.md)\n- [Commits](https://github.com/astral-sh/ruff/compare/0.16.4...0.16.5)\n\nUpdates `hypothesis` from 6.165.10 to 6.167.0\n- [Release notes](https://github.com/HypothesisWorks/hypothesis/releases)\n- [Commits](https://github.com/HypothesisWorks/hypothesis/compare/v6.165.10...v6.167.0)\n\nUpdates `pytest-benchmark` from 5.2.3 to 5.3.0\n- [Release notes](https://github.com/ionelmc/pytest-benchmark/releases)\n- [Changelog](https://github.com/ionelmc/pytest-benchmark/blob/master/CHANGELOG.rst)\n- [Commits](https://github.com/ionelmc/pytest-benchmark/compare/v5.2.3...v5.3.0)\n\n---\nupdated-dependencies:\n- dependency-name: maturin\n  dependency-version: 1.15.0\n  dependency-type: direct:development\n  update-type: version-update:semver-minor\n  dependency-group: python-dependencies\n- dependency-name: ruff\n  dependency-version: 0.16.5\n  dependency-type: direct:development\n  update-type: version-update:semver-patch\n  dependency-group: python-dependencies\n- dependency-name: hypothesis\n  dependency-version: 6.167.0\n  dependency-type: direct:development\n  update-type: version-update:semver-minor\n  dependency-group: python-dependencies\n- dependency-name: pytest-benchmark\n  dependency-version: 5.3.0\n  dependency-type: direct:development\n  update-type: version-update:semver-minor\n  dependency-group: python-dependencies\n...\n\nSigned-off-by: dependabot[bot] <support@github.com>",
          "timestamp": "2026-09-02T05:35:51Z",
          "url": "https://github.com/ZelAnton/processkit-py/commit/e56827e7c1d0bcfb445cda9595a4cc2f42a7f5a5"
        },
        "date": 1790326327448,
        "tool": "pytest",
        "benches": [
          {
            "name": "benchmarks/test_aoutput_as_completed.py::test_aoutput_as_completed_throughput",
            "value": 11.921499821517239,
            "unit": "iter/sec",
            "range": "stddev: 0.0017865186771017806",
            "extra": "mean: 83.88206307692005 msec\nrounds: 13"
          },
          {
            "name": "benchmarks/test_lifecycle_events.py::test_lifecycle_events_throughput",
            "value": 23.685701611355704,
            "unit": "iter/sec",
            "range": "stddev: 0.0016538021299746723",
            "extra": "mean: 42.21956420833095 msec\nrounds: 24"
          },
          {
            "name": "benchmarks/test_output_all.py::test_output_all_concurrency[1]",
            "value": 66.67330571159712,
            "unit": "iter/sec",
            "range": "stddev: 0.0001082436524355827",
            "extra": "mean: 14.998506363635432 msec\nrounds: 66"
          },
          {
            "name": "benchmarks/test_output_all.py::test_output_all_concurrency[10]",
            "value": 18.398015961058352,
            "unit": "iter/sec",
            "range": "stddev: 0.0011896444400072263",
            "extra": "mean: 54.35368694736553 msec\nrounds: 19"
          },
          {
            "name": "benchmarks/test_output_all.py::test_output_all_concurrency[50]",
            "value": 3.4613464050056346,
            "unit": "iter/sec",
            "range": "stddev: 0.0027911252838150906",
            "extra": "mean: 288.9049181999951 msec\nrounds: 5"
          },
          {
            "name": "benchmarks/test_output_all.py::test_aoutput_all_concurrency[1]",
            "value": 65.0949531524793,
            "unit": "iter/sec",
            "range": "stddev: 0.00015818231398554949",
            "extra": "mean: 15.362174048387228 msec\nrounds: 62"
          },
          {
            "name": "benchmarks/test_output_all.py::test_aoutput_all_concurrency[10]",
            "value": 18.11717236602188,
            "unit": "iter/sec",
            "range": "stddev: 0.0011277114357633",
            "extra": "mean: 55.196251368423525 msec\nrounds: 19"
          },
          {
            "name": "benchmarks/test_output_all.py::test_aoutput_all_concurrency[50]",
            "value": 3.4769491490776803,
            "unit": "iter/sec",
            "range": "stddev: 0.002020954192298756",
            "extra": "mean: 287.6084628000001 msec\nrounds: 5"
          },
          {
            "name": "benchmarks/test_process_group.py::test_process_group_start_exit",
            "value": 66.44949104102531,
            "unit": "iter/sec",
            "range": "stddev: 0.00015544905499755487",
            "extra": "mean: 15.049024218749985 msec\nrounds: 64"
          },
          {
            "name": "benchmarks/test_pty.py::test_pty_output_relay",
            "value": 47.20248944586026,
            "unit": "iter/sec",
            "range": "stddev: 0.00024450641832097716",
            "extra": "mean: 21.18532331111409 msec\nrounds: 45"
          },
          {
            "name": "benchmarks/test_spawn_capture.py::test_spawn_capture_processkit",
            "value": 66.17548905885799,
            "unit": "iter/sec",
            "range": "stddev: 0.00013409460269978713",
            "extra": "mean: 15.111335242427558 msec\nrounds: 66"
          },
          {
            "name": "benchmarks/test_spawn_capture.py::test_spawn_capture_subprocess",
            "value": 67.00984112009444,
            "unit": "iter/sec",
            "range": "stddev: 0.0001713946260480287",
            "extra": "mean: 14.923181181817892 msec\nrounds: 66"
          },
          {
            "name": "benchmarks/test_spawn_capture.py::test_spawn_capture_asyncio_subprocess",
            "value": 66.03827315417105,
            "unit": "iter/sec",
            "range": "stddev: 0.0001442213098180708",
            "extra": "mean: 15.142733936507225 msec\nrounds: 63"
          },
          {
            "name": "benchmarks/test_streaming_throughput.py::test_stdout_lines_throughput",
            "value": 3.3759808411844046,
            "unit": "iter/sec",
            "range": "stddev: 0.002110175660090967",
            "extra": "mean: 296.2102118000075 msec\nrounds: 5"
          },
          {
            "name": "benchmarks/test_supervisor.py::test_live_supervisor_session_restarts",
            "value": 8.46053694222417,
            "unit": "iter/sec",
            "range": "stddev: 0.00029858467940087655",
            "extra": "mean: 118.19580799999585 msec\nrounds: 9"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "dependabot[bot]",
            "username": "dependabot[bot]",
            "email": "49699333+dependabot[bot]@users.noreply.github.com"
          },
          "committer": {
            "name": "Zhelezniakou Anton",
            "username": "ZelAnton",
            "email": "github@zelanton.net"
          },
          "id": "e56827e7c1d0bcfb445cda9595a4cc2f42a7f5a5",
          "message": "Update: Bump the python-dependencies group with 4 updates\n\nBumps the python-dependencies group with 4 updates: [maturin](https://github.com/pyo3/maturin), [ruff](https://github.com/astral-sh/ruff), [hypothesis](https://github.com/HypothesisWorks/hypothesis) and [pytest-benchmark](https://github.com/ionelmc/pytest-benchmark).\n\n\nUpdates `maturin` from 1.14.1 to 1.15.0\n- [Release notes](https://github.com/pyo3/maturin/releases)\n- [Changelog](https://github.com/PyO3/maturin/blob/main/Changelog.md)\n- [Commits](https://github.com/pyo3/maturin/compare/v1.14.1...v1.15.0)\n\nUpdates `ruff` from 0.16.4 to 0.16.5\n- [Release notes](https://github.com/astral-sh/ruff/releases)\n- [Changelog](https://github.com/astral-sh/ruff/blob/main/CHANGELOG.md)\n- [Commits](https://github.com/astral-sh/ruff/compare/0.16.4...0.16.5)\n\nUpdates `hypothesis` from 6.165.10 to 6.167.0\n- [Release notes](https://github.com/HypothesisWorks/hypothesis/releases)\n- [Commits](https://github.com/HypothesisWorks/hypothesis/compare/v6.165.10...v6.167.0)\n\nUpdates `pytest-benchmark` from 5.2.3 to 5.3.0\n- [Release notes](https://github.com/ionelmc/pytest-benchmark/releases)\n- [Changelog](https://github.com/ionelmc/pytest-benchmark/blob/master/CHANGELOG.rst)\n- [Commits](https://github.com/ionelmc/pytest-benchmark/compare/v5.2.3...v5.3.0)\n\n---\nupdated-dependencies:\n- dependency-name: maturin\n  dependency-version: 1.15.0\n  dependency-type: direct:development\n  update-type: version-update:semver-minor\n  dependency-group: python-dependencies\n- dependency-name: ruff\n  dependency-version: 0.16.5\n  dependency-type: direct:development\n  update-type: version-update:semver-patch\n  dependency-group: python-dependencies\n- dependency-name: hypothesis\n  dependency-version: 6.167.0\n  dependency-type: direct:development\n  update-type: version-update:semver-minor\n  dependency-group: python-dependencies\n- dependency-name: pytest-benchmark\n  dependency-version: 5.3.0\n  dependency-type: direct:development\n  update-type: version-update:semver-minor\n  dependency-group: python-dependencies\n...\n\nSigned-off-by: dependabot[bot] <support@github.com>",
          "timestamp": "2026-09-02T05:35:51Z",
          "url": "https://github.com/ZelAnton/processkit-py/commit/e56827e7c1d0bcfb445cda9595a4cc2f42a7f5a5"
        },
        "date": 1790411698995,
        "tool": "pytest",
        "benches": [
          {
            "name": "benchmarks/test_aoutput_as_completed.py::test_aoutput_as_completed_throughput",
            "value": 11.881240237007546,
            "unit": "iter/sec",
            "range": "stddev: 0.0018397810637187137",
            "extra": "mean: 84.16629746154041 msec\nrounds: 13"
          },
          {
            "name": "benchmarks/test_lifecycle_events.py::test_lifecycle_events_throughput",
            "value": 19.109904500560184,
            "unit": "iter/sec",
            "range": "stddev: 0.004791192152823691",
            "extra": "mean: 52.32888526317263 msec\nrounds: 19"
          },
          {
            "name": "benchmarks/test_output_all.py::test_output_all_concurrency[1]",
            "value": 69.25993240949796,
            "unit": "iter/sec",
            "range": "stddev: 0.00041012427117068236",
            "extra": "mean: 14.43836234328847 msec\nrounds: 67"
          },
          {
            "name": "benchmarks/test_output_all.py::test_output_all_concurrency[10]",
            "value": 18.302831265256426,
            "unit": "iter/sec",
            "range": "stddev: 0.0008203737184294275",
            "extra": "mean: 54.636355736845054 msec\nrounds: 19"
          },
          {
            "name": "benchmarks/test_output_all.py::test_output_all_concurrency[50]",
            "value": 3.400512840318785,
            "unit": "iter/sec",
            "range": "stddev: 0.0024004685156898474",
            "extra": "mean: 294.0732904000015 msec\nrounds: 5"
          },
          {
            "name": "benchmarks/test_output_all.py::test_aoutput_all_concurrency[1]",
            "value": 67.91713514307378,
            "unit": "iter/sec",
            "range": "stddev: 0.0002467574814215622",
            "extra": "mean: 14.723824818190678 msec\nrounds: 66"
          },
          {
            "name": "benchmarks/test_output_all.py::test_aoutput_all_concurrency[10]",
            "value": 17.916143681862152,
            "unit": "iter/sec",
            "range": "stddev: 0.0013334726363595979",
            "extra": "mean: 55.81558273683497 msec\nrounds: 19"
          },
          {
            "name": "benchmarks/test_output_all.py::test_aoutput_all_concurrency[50]",
            "value": 3.439633917065757,
            "unit": "iter/sec",
            "range": "stddev: 0.0009314525438367925",
            "extra": "mean: 290.72861359998114 msec\nrounds: 5"
          },
          {
            "name": "benchmarks/test_process_group.py::test_process_group_start_exit",
            "value": 69.40092902716908,
            "unit": "iter/sec",
            "range": "stddev: 0.00015436692556364357",
            "extra": "mean: 14.40902901470555 msec\nrounds: 68"
          },
          {
            "name": "benchmarks/test_pty.py::test_pty_output_relay",
            "value": 49.02346621696553,
            "unit": "iter/sec",
            "range": "stddev: 0.0004633569378599275",
            "extra": "mean: 20.398394425523716 msec\nrounds: 47"
          },
          {
            "name": "benchmarks/test_spawn_capture.py::test_spawn_capture_processkit",
            "value": 69.44227367452933,
            "unit": "iter/sec",
            "range": "stddev: 0.00020263556422401536",
            "extra": "mean: 14.400450144920718 msec\nrounds: 69"
          },
          {
            "name": "benchmarks/test_spawn_capture.py::test_spawn_capture_subprocess",
            "value": 70.33379197169738,
            "unit": "iter/sec",
            "range": "stddev: 0.00010672613899139119",
            "extra": "mean: 14.217916764709692 msec\nrounds: 68"
          },
          {
            "name": "benchmarks/test_spawn_capture.py::test_spawn_capture_asyncio_subprocess",
            "value": 69.14648156605347,
            "unit": "iter/sec",
            "range": "stddev: 0.00018799083737181503",
            "extra": "mean: 14.462051826089391 msec\nrounds: 69"
          },
          {
            "name": "benchmarks/test_streaming_throughput.py::test_stdout_lines_throughput",
            "value": 2.588813763273934,
            "unit": "iter/sec",
            "range": "stddev: 0.03667814012054706",
            "extra": "mean: 386.2773035999908 msec\nrounds: 5"
          },
          {
            "name": "benchmarks/test_supervisor.py::test_live_supervisor_session_restarts",
            "value": 8.730240501101518,
            "unit": "iter/sec",
            "range": "stddev: 0.0006363140328204142",
            "extra": "mean: 114.54438166667084 msec\nrounds: 9"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "dependabot[bot]",
            "username": "dependabot[bot]",
            "email": "49699333+dependabot[bot]@users.noreply.github.com"
          },
          "committer": {
            "name": "Zhelezniakou Anton",
            "username": "ZelAnton",
            "email": "github@zelanton.net"
          },
          "id": "e56827e7c1d0bcfb445cda9595a4cc2f42a7f5a5",
          "message": "Update: Bump the python-dependencies group with 4 updates\n\nBumps the python-dependencies group with 4 updates: [maturin](https://github.com/pyo3/maturin), [ruff](https://github.com/astral-sh/ruff), [hypothesis](https://github.com/HypothesisWorks/hypothesis) and [pytest-benchmark](https://github.com/ionelmc/pytest-benchmark).\n\n\nUpdates `maturin` from 1.14.1 to 1.15.0\n- [Release notes](https://github.com/pyo3/maturin/releases)\n- [Changelog](https://github.com/PyO3/maturin/blob/main/Changelog.md)\n- [Commits](https://github.com/pyo3/maturin/compare/v1.14.1...v1.15.0)\n\nUpdates `ruff` from 0.16.4 to 0.16.5\n- [Release notes](https://github.com/astral-sh/ruff/releases)\n- [Changelog](https://github.com/astral-sh/ruff/blob/main/CHANGELOG.md)\n- [Commits](https://github.com/astral-sh/ruff/compare/0.16.4...0.16.5)\n\nUpdates `hypothesis` from 6.165.10 to 6.167.0\n- [Release notes](https://github.com/HypothesisWorks/hypothesis/releases)\n- [Commits](https://github.com/HypothesisWorks/hypothesis/compare/v6.165.10...v6.167.0)\n\nUpdates `pytest-benchmark` from 5.2.3 to 5.3.0\n- [Release notes](https://github.com/ionelmc/pytest-benchmark/releases)\n- [Changelog](https://github.com/ionelmc/pytest-benchmark/blob/master/CHANGELOG.rst)\n- [Commits](https://github.com/ionelmc/pytest-benchmark/compare/v5.2.3...v5.3.0)\n\n---\nupdated-dependencies:\n- dependency-name: maturin\n  dependency-version: 1.15.0\n  dependency-type: direct:development\n  update-type: version-update:semver-minor\n  dependency-group: python-dependencies\n- dependency-name: ruff\n  dependency-version: 0.16.5\n  dependency-type: direct:development\n  update-type: version-update:semver-patch\n  dependency-group: python-dependencies\n- dependency-name: hypothesis\n  dependency-version: 6.167.0\n  dependency-type: direct:development\n  update-type: version-update:semver-minor\n  dependency-group: python-dependencies\n- dependency-name: pytest-benchmark\n  dependency-version: 5.3.0\n  dependency-type: direct:development\n  update-type: version-update:semver-minor\n  dependency-group: python-dependencies\n...\n\nSigned-off-by: dependabot[bot] <support@github.com>",
          "timestamp": "2026-09-02T05:35:51Z",
          "url": "https://github.com/ZelAnton/processkit-py/commit/e56827e7c1d0bcfb445cda9595a4cc2f42a7f5a5"
        },
        "date": 1790500479861,
        "tool": "pytest",
        "benches": [
          {
            "name": "benchmarks/test_aoutput_as_completed.py::test_aoutput_as_completed_throughput",
            "value": 11.941342696057452,
            "unit": "iter/sec",
            "range": "stddev: 0.0033074969411395435",
            "extra": "mean: 83.74267663636849 msec\nrounds: 11"
          },
          {
            "name": "benchmarks/test_lifecycle_events.py::test_lifecycle_events_throughput",
            "value": 18.516240438025225,
            "unit": "iter/sec",
            "range": "stddev: 0.005035096400336403",
            "extra": "mean: 54.006643700002144 msec\nrounds: 20"
          },
          {
            "name": "benchmarks/test_output_all.py::test_output_all_concurrency[1]",
            "value": 69.38532648427638,
            "unit": "iter/sec",
            "range": "stddev: 0.00047670184381648733",
            "extra": "mean: 14.412269144926675 msec\nrounds: 69"
          },
          {
            "name": "benchmarks/test_output_all.py::test_output_all_concurrency[10]",
            "value": 17.978110894904685,
            "unit": "iter/sec",
            "range": "stddev: 0.0014697484357954348",
            "extra": "mean: 55.623196777778126 msec\nrounds: 18"
          },
          {
            "name": "benchmarks/test_output_all.py::test_output_all_concurrency[50]",
            "value": 3.383311383536774,
            "unit": "iter/sec",
            "range": "stddev: 0.010499470741826781",
            "extra": "mean: 295.5684200000064 msec\nrounds: 5"
          },
          {
            "name": "benchmarks/test_output_all.py::test_aoutput_all_concurrency[1]",
            "value": 68.13599876390583,
            "unit": "iter/sec",
            "range": "stddev: 0.0002131835617333596",
            "extra": "mean: 14.676529560607795 msec\nrounds: 66"
          },
          {
            "name": "benchmarks/test_output_all.py::test_aoutput_all_concurrency[10]",
            "value": 17.71343172124089,
            "unit": "iter/sec",
            "range": "stddev: 0.0013726242259749766",
            "extra": "mean: 56.45433452631652 msec\nrounds: 19"
          },
          {
            "name": "benchmarks/test_output_all.py::test_aoutput_all_concurrency[50]",
            "value": 3.442178091059191,
            "unit": "iter/sec",
            "range": "stddev: 0.0024879185259990095",
            "extra": "mean: 290.5137309999816 msec\nrounds: 5"
          },
          {
            "name": "benchmarks/test_process_group.py::test_process_group_start_exit",
            "value": 70.07773020803435,
            "unit": "iter/sec",
            "range": "stddev: 0.0001370181451237718",
            "extra": "mean: 14.269868573530808 msec\nrounds: 68"
          },
          {
            "name": "benchmarks/test_pty.py::test_pty_output_relay",
            "value": 49.24006801812314,
            "unit": "iter/sec",
            "range": "stddev: 0.00045091004496262136",
            "extra": "mean: 20.308664066669106 msec\nrounds: 45"
          },
          {
            "name": "benchmarks/test_spawn_capture.py::test_spawn_capture_processkit",
            "value": 69.40567543496695,
            "unit": "iter/sec",
            "range": "stddev: 0.00019641853492882976",
            "extra": "mean: 14.408043632353943 msec\nrounds: 68"
          },
          {
            "name": "benchmarks/test_spawn_capture.py::test_spawn_capture_subprocess",
            "value": 70.71277490243754,
            "unit": "iter/sec",
            "range": "stddev: 0.00013665703051249324",
            "extra": "mean: 14.141716279409208 msec\nrounds: 68"
          },
          {
            "name": "benchmarks/test_spawn_capture.py::test_spawn_capture_asyncio_subprocess",
            "value": 68.81311185953167,
            "unit": "iter/sec",
            "range": "stddev: 0.00015119853497647941",
            "extra": "mean: 14.532114199998713 msec\nrounds: 65"
          },
          {
            "name": "benchmarks/test_streaming_throughput.py::test_stdout_lines_throughput",
            "value": 2.4611461539328165,
            "unit": "iter/sec",
            "range": "stddev: 0.02802509865403328",
            "extra": "mean: 406.3147563999962 msec\nrounds: 5"
          },
          {
            "name": "benchmarks/test_supervisor.py::test_live_supervisor_session_restarts",
            "value": 8.72140106990235,
            "unit": "iter/sec",
            "range": "stddev: 0.0012253267946853265",
            "extra": "mean: 114.66047622222202 msec\nrounds: 9"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "dependabot[bot]",
            "username": "dependabot[bot]",
            "email": "49699333+dependabot[bot]@users.noreply.github.com"
          },
          "committer": {
            "name": "Zhelezniakou Anton",
            "username": "ZelAnton",
            "email": "github@zelanton.net"
          },
          "id": "e56827e7c1d0bcfb445cda9595a4cc2f42a7f5a5",
          "message": "Update: Bump the python-dependencies group with 4 updates\n\nBumps the python-dependencies group with 4 updates: [maturin](https://github.com/pyo3/maturin), [ruff](https://github.com/astral-sh/ruff), [hypothesis](https://github.com/HypothesisWorks/hypothesis) and [pytest-benchmark](https://github.com/ionelmc/pytest-benchmark).\n\n\nUpdates `maturin` from 1.14.1 to 1.15.0\n- [Release notes](https://github.com/pyo3/maturin/releases)\n- [Changelog](https://github.com/PyO3/maturin/blob/main/Changelog.md)\n- [Commits](https://github.com/pyo3/maturin/compare/v1.14.1...v1.15.0)\n\nUpdates `ruff` from 0.16.4 to 0.16.5\n- [Release notes](https://github.com/astral-sh/ruff/releases)\n- [Changelog](https://github.com/astral-sh/ruff/blob/main/CHANGELOG.md)\n- [Commits](https://github.com/astral-sh/ruff/compare/0.16.4...0.16.5)\n\nUpdates `hypothesis` from 6.165.10 to 6.167.0\n- [Release notes](https://github.com/HypothesisWorks/hypothesis/releases)\n- [Commits](https://github.com/HypothesisWorks/hypothesis/compare/v6.165.10...v6.167.0)\n\nUpdates `pytest-benchmark` from 5.2.3 to 5.3.0\n- [Release notes](https://github.com/ionelmc/pytest-benchmark/releases)\n- [Changelog](https://github.com/ionelmc/pytest-benchmark/blob/master/CHANGELOG.rst)\n- [Commits](https://github.com/ionelmc/pytest-benchmark/compare/v5.2.3...v5.3.0)\n\n---\nupdated-dependencies:\n- dependency-name: maturin\n  dependency-version: 1.15.0\n  dependency-type: direct:development\n  update-type: version-update:semver-minor\n  dependency-group: python-dependencies\n- dependency-name: ruff\n  dependency-version: 0.16.5\n  dependency-type: direct:development\n  update-type: version-update:semver-patch\n  dependency-group: python-dependencies\n- dependency-name: hypothesis\n  dependency-version: 6.167.0\n  dependency-type: direct:development\n  update-type: version-update:semver-minor\n  dependency-group: python-dependencies\n- dependency-name: pytest-benchmark\n  dependency-version: 5.3.0\n  dependency-type: direct:development\n  update-type: version-update:semver-minor\n  dependency-group: python-dependencies\n...\n\nSigned-off-by: dependabot[bot] <support@github.com>",
          "timestamp": "2026-09-02T05:35:51Z",
          "url": "https://github.com/ZelAnton/processkit-py/commit/e56827e7c1d0bcfb445cda9595a4cc2f42a7f5a5"
        },
        "date": 1790588658946,
        "tool": "pytest",
        "benches": [
          {
            "name": "benchmarks/test_aoutput_as_completed.py::test_aoutput_as_completed_throughput",
            "value": 14.30105705900977,
            "unit": "iter/sec",
            "range": "stddev: 0.005144876967023092",
            "extra": "mean: 69.92490106666575 msec\nrounds: 15"
          },
          {
            "name": "benchmarks/test_lifecycle_events.py::test_lifecycle_events_throughput",
            "value": 29.728733865354357,
            "unit": "iter/sec",
            "range": "stddev: 0.0010010899684829435",
            "extra": "mean: 33.63749039999959 msec\nrounds: 30"
          },
          {
            "name": "benchmarks/test_output_all.py::test_output_all_concurrency[1]",
            "value": 82.12857735804907,
            "unit": "iter/sec",
            "range": "stddev: 0.00043311556806303333",
            "extra": "mean: 12.176029734940908 msec\nrounds: 83"
          },
          {
            "name": "benchmarks/test_output_all.py::test_output_all_concurrency[10]",
            "value": 22.590745800580013,
            "unit": "iter/sec",
            "range": "stddev: 0.001997355659754363",
            "extra": "mean: 44.2659135217362 msec\nrounds: 23"
          },
          {
            "name": "benchmarks/test_output_all.py::test_output_all_concurrency[50]",
            "value": 4.185440137519697,
            "unit": "iter/sec",
            "range": "stddev: 0.004710420924321368",
            "extra": "mean: 238.92349840000406 msec\nrounds: 5"
          },
          {
            "name": "benchmarks/test_output_all.py::test_aoutput_all_concurrency[1]",
            "value": 75.05404733421534,
            "unit": "iter/sec",
            "range": "stddev: 0.0005254700443400543",
            "extra": "mean: 13.323731837498443 msec\nrounds: 80"
          },
          {
            "name": "benchmarks/test_output_all.py::test_aoutput_all_concurrency[10]",
            "value": 20.81883965540274,
            "unit": "iter/sec",
            "range": "stddev: 0.001889462121467475",
            "extra": "mean: 48.03341668182203 msec\nrounds: 22"
          },
          {
            "name": "benchmarks/test_output_all.py::test_aoutput_all_concurrency[50]",
            "value": 4.29847366985727,
            "unit": "iter/sec",
            "range": "stddev: 0.0048912297250510405",
            "extra": "mean: 232.64071780000108 msec\nrounds: 5"
          },
          {
            "name": "benchmarks/test_process_group.py::test_process_group_start_exit",
            "value": 82.11358723047019,
            "unit": "iter/sec",
            "range": "stddev: 0.0002005999292307612",
            "extra": "mean: 12.178252512501686 msec\nrounds: 80"
          },
          {
            "name": "benchmarks/test_pty.py::test_pty_output_relay",
            "value": 57.69097823057742,
            "unit": "iter/sec",
            "range": "stddev: 0.0004851914446483931",
            "extra": "mean: 17.333732771928958 msec\nrounds: 57"
          },
          {
            "name": "benchmarks/test_spawn_capture.py::test_spawn_capture_processkit",
            "value": 78.64183080031245,
            "unit": "iter/sec",
            "range": "stddev: 0.00046092998548832653",
            "extra": "mean: 12.715878939024227 msec\nrounds: 82"
          },
          {
            "name": "benchmarks/test_spawn_capture.py::test_spawn_capture_subprocess",
            "value": 81.77352922727937,
            "unit": "iter/sec",
            "range": "stddev: 0.0005981185253160707",
            "extra": "mean: 12.228896189873671 msec\nrounds: 79"
          },
          {
            "name": "benchmarks/test_spawn_capture.py::test_spawn_capture_asyncio_subprocess",
            "value": 79.61701333612159,
            "unit": "iter/sec",
            "range": "stddev: 0.0004466492726351171",
            "extra": "mean: 12.56012952631455 msec\nrounds: 76"
          },
          {
            "name": "benchmarks/test_streaming_throughput.py::test_stdout_lines_throughput",
            "value": 4.300083075971175,
            "unit": "iter/sec",
            "range": "stddev: 0.00433654765109403",
            "extra": "mean: 232.55364659999032 msec\nrounds: 5"
          },
          {
            "name": "benchmarks/test_supervisor.py::test_live_supervisor_session_restarts",
            "value": 9.839057034219719,
            "unit": "iter/sec",
            "range": "stddev: 0.0017576667893251597",
            "extra": "mean: 101.63575599999604 msec\nrounds: 10"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "dependabot[bot]",
            "username": "dependabot[bot]",
            "email": "49699333+dependabot[bot]@users.noreply.github.com"
          },
          "committer": {
            "name": "Zhelezniakou Anton",
            "username": "ZelAnton",
            "email": "github@zelanton.net"
          },
          "id": "e56827e7c1d0bcfb445cda9595a4cc2f42a7f5a5",
          "message": "Update: Bump the python-dependencies group with 4 updates\n\nBumps the python-dependencies group with 4 updates: [maturin](https://github.com/pyo3/maturin), [ruff](https://github.com/astral-sh/ruff), [hypothesis](https://github.com/HypothesisWorks/hypothesis) and [pytest-benchmark](https://github.com/ionelmc/pytest-benchmark).\n\n\nUpdates `maturin` from 1.14.1 to 1.15.0\n- [Release notes](https://github.com/pyo3/maturin/releases)\n- [Changelog](https://github.com/PyO3/maturin/blob/main/Changelog.md)\n- [Commits](https://github.com/pyo3/maturin/compare/v1.14.1...v1.15.0)\n\nUpdates `ruff` from 0.16.4 to 0.16.5\n- [Release notes](https://github.com/astral-sh/ruff/releases)\n- [Changelog](https://github.com/astral-sh/ruff/blob/main/CHANGELOG.md)\n- [Commits](https://github.com/astral-sh/ruff/compare/0.16.4...0.16.5)\n\nUpdates `hypothesis` from 6.165.10 to 6.167.0\n- [Release notes](https://github.com/HypothesisWorks/hypothesis/releases)\n- [Commits](https://github.com/HypothesisWorks/hypothesis/compare/v6.165.10...v6.167.0)\n\nUpdates `pytest-benchmark` from 5.2.3 to 5.3.0\n- [Release notes](https://github.com/ionelmc/pytest-benchmark/releases)\n- [Changelog](https://github.com/ionelmc/pytest-benchmark/blob/master/CHANGELOG.rst)\n- [Commits](https://github.com/ionelmc/pytest-benchmark/compare/v5.2.3...v5.3.0)\n\n---\nupdated-dependencies:\n- dependency-name: maturin\n  dependency-version: 1.15.0\n  dependency-type: direct:development\n  update-type: version-update:semver-minor\n  dependency-group: python-dependencies\n- dependency-name: ruff\n  dependency-version: 0.16.5\n  dependency-type: direct:development\n  update-type: version-update:semver-patch\n  dependency-group: python-dependencies\n- dependency-name: hypothesis\n  dependency-version: 6.167.0\n  dependency-type: direct:development\n  update-type: version-update:semver-minor\n  dependency-group: python-dependencies\n- dependency-name: pytest-benchmark\n  dependency-version: 5.3.0\n  dependency-type: direct:development\n  update-type: version-update:semver-minor\n  dependency-group: python-dependencies\n...\n\nSigned-off-by: dependabot[bot] <support@github.com>",
          "timestamp": "2026-09-02T05:35:51Z",
          "url": "https://github.com/ZelAnton/processkit-py/commit/e56827e7c1d0bcfb445cda9595a4cc2f42a7f5a5"
        },
        "date": 1790675311386,
        "tool": "pytest",
        "benches": [
          {
            "name": "benchmarks/test_aoutput_as_completed.py::test_aoutput_as_completed_throughput",
            "value": 11.531876570819197,
            "unit": "iter/sec",
            "range": "stddev: 0.009333053621872698",
            "extra": "mean: 86.71615533333465 msec\nrounds: 12"
          },
          {
            "name": "benchmarks/test_lifecycle_events.py::test_lifecycle_events_throughput",
            "value": 19.444971087181198,
            "unit": "iter/sec",
            "range": "stddev: 0.005032334124299287",
            "extra": "mean: 51.427178549997166 msec\nrounds: 20"
          },
          {
            "name": "benchmarks/test_output_all.py::test_output_all_concurrency[1]",
            "value": 70.70480151147046,
            "unit": "iter/sec",
            "range": "stddev: 0.00010787907508325574",
            "extra": "mean: 14.143311042854275 msec\nrounds: 70"
          },
          {
            "name": "benchmarks/test_output_all.py::test_output_all_concurrency[10]",
            "value": 18.243360981691005,
            "unit": "iter/sec",
            "range": "stddev: 0.0016383583251815886",
            "extra": "mean: 54.814461052631565 msec\nrounds: 19"
          },
          {
            "name": "benchmarks/test_output_all.py::test_output_all_concurrency[50]",
            "value": 3.50937333297977,
            "unit": "iter/sec",
            "range": "stddev: 0.0014311744272935492",
            "extra": "mean: 284.9511593999921 msec\nrounds: 5"
          },
          {
            "name": "benchmarks/test_output_all.py::test_aoutput_all_concurrency[1]",
            "value": 69.57277341616162,
            "unit": "iter/sec",
            "range": "stddev: 0.00016450429230146826",
            "extra": "mean: 14.373438787876493 msec\nrounds: 66"
          },
          {
            "name": "benchmarks/test_output_all.py::test_aoutput_all_concurrency[10]",
            "value": 18.24492582637596,
            "unit": "iter/sec",
            "range": "stddev: 0.0012155267215729966",
            "extra": "mean: 54.809759684215315 msec\nrounds: 19"
          },
          {
            "name": "benchmarks/test_output_all.py::test_aoutput_all_concurrency[50]",
            "value": 3.5137279111243584,
            "unit": "iter/sec",
            "range": "stddev: 0.001997524445708971",
            "extra": "mean: 284.59801819999484 msec\nrounds: 5"
          },
          {
            "name": "benchmarks/test_process_group.py::test_process_group_start_exit",
            "value": 70.76539013191083,
            "unit": "iter/sec",
            "range": "stddev: 0.00009872759163940007",
            "extra": "mean: 14.131201681159975 msec\nrounds: 69"
          },
          {
            "name": "benchmarks/test_pty.py::test_pty_output_relay",
            "value": 50.010538751451335,
            "unit": "iter/sec",
            "range": "stddev: 0.0003961720455149325",
            "extra": "mean: 19.995785387754488 msec\nrounds: 49"
          },
          {
            "name": "benchmarks/test_spawn_capture.py::test_spawn_capture_processkit",
            "value": 70.84083423074306,
            "unit": "iter/sec",
            "range": "stddev: 0.00008502628939149408",
            "extra": "mean: 14.116152228569133 msec\nrounds: 70"
          },
          {
            "name": "benchmarks/test_spawn_capture.py::test_spawn_capture_subprocess",
            "value": 70.87314531446034,
            "unit": "iter/sec",
            "range": "stddev: 0.00014912726149608866",
            "extra": "mean: 14.109716671428275 msec\nrounds: 70"
          },
          {
            "name": "benchmarks/test_spawn_capture.py::test_spawn_capture_asyncio_subprocess",
            "value": 69.86779065809675,
            "unit": "iter/sec",
            "range": "stddev: 0.00008001514118780637",
            "extra": "mean: 14.3127468405803 msec\nrounds: 69"
          },
          {
            "name": "benchmarks/test_streaming_throughput.py::test_stdout_lines_throughput",
            "value": 2.444978576202897,
            "unit": "iter/sec",
            "range": "stddev: 0.011584985571621506",
            "extra": "mean: 409.00153879999266 msec\nrounds: 5"
          },
          {
            "name": "benchmarks/test_supervisor.py::test_live_supervisor_session_restarts",
            "value": 8.934978029420503,
            "unit": "iter/sec",
            "range": "stddev: 0.0007001339930253382",
            "extra": "mean: 111.91969322221793 msec\nrounds: 9"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "dependabot[bot]",
            "username": "dependabot[bot]",
            "email": "49699333+dependabot[bot]@users.noreply.github.com"
          },
          "committer": {
            "name": "Zhelezniakou Anton",
            "username": "ZelAnton",
            "email": "github@zelanton.net"
          },
          "id": "e56827e7c1d0bcfb445cda9595a4cc2f42a7f5a5",
          "message": "Update: Bump the python-dependencies group with 4 updates\n\nBumps the python-dependencies group with 4 updates: [maturin](https://github.com/pyo3/maturin), [ruff](https://github.com/astral-sh/ruff), [hypothesis](https://github.com/HypothesisWorks/hypothesis) and [pytest-benchmark](https://github.com/ionelmc/pytest-benchmark).\n\n\nUpdates `maturin` from 1.14.1 to 1.15.0\n- [Release notes](https://github.com/pyo3/maturin/releases)\n- [Changelog](https://github.com/PyO3/maturin/blob/main/Changelog.md)\n- [Commits](https://github.com/pyo3/maturin/compare/v1.14.1...v1.15.0)\n\nUpdates `ruff` from 0.16.4 to 0.16.5\n- [Release notes](https://github.com/astral-sh/ruff/releases)\n- [Changelog](https://github.com/astral-sh/ruff/blob/main/CHANGELOG.md)\n- [Commits](https://github.com/astral-sh/ruff/compare/0.16.4...0.16.5)\n\nUpdates `hypothesis` from 6.165.10 to 6.167.0\n- [Release notes](https://github.com/HypothesisWorks/hypothesis/releases)\n- [Commits](https://github.com/HypothesisWorks/hypothesis/compare/v6.165.10...v6.167.0)\n\nUpdates `pytest-benchmark` from 5.2.3 to 5.3.0\n- [Release notes](https://github.com/ionelmc/pytest-benchmark/releases)\n- [Changelog](https://github.com/ionelmc/pytest-benchmark/blob/master/CHANGELOG.rst)\n- [Commits](https://github.com/ionelmc/pytest-benchmark/compare/v5.2.3...v5.3.0)\n\n---\nupdated-dependencies:\n- dependency-name: maturin\n  dependency-version: 1.15.0\n  dependency-type: direct:development\n  update-type: version-update:semver-minor\n  dependency-group: python-dependencies\n- dependency-name: ruff\n  dependency-version: 0.16.5\n  dependency-type: direct:development\n  update-type: version-update:semver-patch\n  dependency-group: python-dependencies\n- dependency-name: hypothesis\n  dependency-version: 6.167.0\n  dependency-type: direct:development\n  update-type: version-update:semver-minor\n  dependency-group: python-dependencies\n- dependency-name: pytest-benchmark\n  dependency-version: 5.3.0\n  dependency-type: direct:development\n  update-type: version-update:semver-minor\n  dependency-group: python-dependencies\n...\n\nSigned-off-by: dependabot[bot] <support@github.com>",
          "timestamp": "2026-09-02T05:35:51Z",
          "url": "https://github.com/ZelAnton/processkit-py/commit/e56827e7c1d0bcfb445cda9595a4cc2f42a7f5a5"
        },
        "date": 1790761261080,
        "tool": "pytest",
        "benches": [
          {
            "name": "benchmarks/test_aoutput_as_completed.py::test_aoutput_as_completed_throughput",
            "value": 10.801481386450087,
            "unit": "iter/sec",
            "range": "stddev: 0.005908522492225056",
            "extra": "mean: 92.57989383330785 msec\nrounds: 12"
          },
          {
            "name": "benchmarks/test_lifecycle_events.py::test_lifecycle_events_throughput",
            "value": 19.326973458834228,
            "unit": "iter/sec",
            "range": "stddev: 0.00521975401895389",
            "extra": "mean: 51.74115865217929 msec\nrounds: 23"
          },
          {
            "name": "benchmarks/test_output_all.py::test_output_all_concurrency[1]",
            "value": 62.16368425379584,
            "unit": "iter/sec",
            "range": "stddev: 0.00040088020206701383",
            "extra": "mean: 16.08656262903108 msec\nrounds: 62"
          },
          {
            "name": "benchmarks/test_output_all.py::test_output_all_concurrency[10]",
            "value": 16.72572087446388,
            "unit": "iter/sec",
            "range": "stddev: 0.0013963401435787021",
            "extra": "mean: 59.78815547058168 msec\nrounds: 17"
          },
          {
            "name": "benchmarks/test_output_all.py::test_output_all_concurrency[50]",
            "value": 3.2955866331660917,
            "unit": "iter/sec",
            "range": "stddev: 0.0027183593155436702",
            "extra": "mean: 303.4361135999916 msec\nrounds: 5"
          },
          {
            "name": "benchmarks/test_output_all.py::test_aoutput_all_concurrency[1]",
            "value": 61.017001152718684,
            "unit": "iter/sec",
            "range": "stddev: 0.00047737437177467363",
            "extra": "mean: 16.388874921878127 msec\nrounds: 64"
          },
          {
            "name": "benchmarks/test_output_all.py::test_aoutput_all_concurrency[10]",
            "value": 16.736540016591402,
            "unit": "iter/sec",
            "range": "stddev: 0.0012907683342922118",
            "extra": "mean: 59.749506111100146 msec\nrounds: 18"
          },
          {
            "name": "benchmarks/test_output_all.py::test_aoutput_all_concurrency[50]",
            "value": 3.2919531595067753,
            "unit": "iter/sec",
            "range": "stddev: 0.003918303307065986",
            "extra": "mean: 303.7710294000135 msec\nrounds: 5"
          },
          {
            "name": "benchmarks/test_process_group.py::test_process_group_start_exit",
            "value": 63.969792086361984,
            "unit": "iter/sec",
            "range": "stddev: 0.0004371146580927701",
            "extra": "mean: 15.632378461539421 msec\nrounds: 65"
          },
          {
            "name": "benchmarks/test_pty.py::test_pty_output_relay",
            "value": 44.474263481320975,
            "unit": "iter/sec",
            "range": "stddev: 0.000514448668755939",
            "extra": "mean: 22.48491423404901 msec\nrounds: 47"
          },
          {
            "name": "benchmarks/test_spawn_capture.py::test_spawn_capture_processkit",
            "value": 64.20402807405533,
            "unit": "iter/sec",
            "range": "stddev: 0.0003052610856244983",
            "extra": "mean: 15.57534674999772 msec\nrounds: 64"
          },
          {
            "name": "benchmarks/test_spawn_capture.py::test_spawn_capture_subprocess",
            "value": 67.28293905374578,
            "unit": "iter/sec",
            "range": "stddev: 0.0002925993420389453",
            "extra": "mean: 14.862608769233423 msec\nrounds: 65"
          },
          {
            "name": "benchmarks/test_spawn_capture.py::test_spawn_capture_asyncio_subprocess",
            "value": 64.98889807440736,
            "unit": "iter/sec",
            "range": "stddev: 0.0003233771945714565",
            "extra": "mean: 15.387243508192366 msec\nrounds: 61"
          },
          {
            "name": "benchmarks/test_streaming_throughput.py::test_stdout_lines_throughput",
            "value": 2.4242884957145696,
            "unit": "iter/sec",
            "range": "stddev: 0.01164615685213729",
            "extra": "mean: 412.4921608000477 msec\nrounds: 5"
          },
          {
            "name": "benchmarks/test_supervisor.py::test_live_supervisor_session_restarts",
            "value": 8.01764354799558,
            "unit": "iter/sec",
            "range": "stddev: 0.001644439321428935",
            "extra": "mean: 124.7249262222441 msec\nrounds: 9"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "dependabot[bot]",
            "username": "dependabot[bot]",
            "email": "49699333+dependabot[bot]@users.noreply.github.com"
          },
          "committer": {
            "name": "Zhelezniakou Anton",
            "username": "ZelAnton",
            "email": "github@zelanton.net"
          },
          "id": "e56827e7c1d0bcfb445cda9595a4cc2f42a7f5a5",
          "message": "Update: Bump the python-dependencies group with 4 updates\n\nBumps the python-dependencies group with 4 updates: [maturin](https://github.com/pyo3/maturin), [ruff](https://github.com/astral-sh/ruff), [hypothesis](https://github.com/HypothesisWorks/hypothesis) and [pytest-benchmark](https://github.com/ionelmc/pytest-benchmark).\n\n\nUpdates `maturin` from 1.14.1 to 1.15.0\n- [Release notes](https://github.com/pyo3/maturin/releases)\n- [Changelog](https://github.com/PyO3/maturin/blob/main/Changelog.md)\n- [Commits](https://github.com/pyo3/maturin/compare/v1.14.1...v1.15.0)\n\nUpdates `ruff` from 0.16.4 to 0.16.5\n- [Release notes](https://github.com/astral-sh/ruff/releases)\n- [Changelog](https://github.com/astral-sh/ruff/blob/main/CHANGELOG.md)\n- [Commits](https://github.com/astral-sh/ruff/compare/0.16.4...0.16.5)\n\nUpdates `hypothesis` from 6.165.10 to 6.167.0\n- [Release notes](https://github.com/HypothesisWorks/hypothesis/releases)\n- [Commits](https://github.com/HypothesisWorks/hypothesis/compare/v6.165.10...v6.167.0)\n\nUpdates `pytest-benchmark` from 5.2.3 to 5.3.0\n- [Release notes](https://github.com/ionelmc/pytest-benchmark/releases)\n- [Changelog](https://github.com/ionelmc/pytest-benchmark/blob/master/CHANGELOG.rst)\n- [Commits](https://github.com/ionelmc/pytest-benchmark/compare/v5.2.3...v5.3.0)\n\n---\nupdated-dependencies:\n- dependency-name: maturin\n  dependency-version: 1.15.0\n  dependency-type: direct:development\n  update-type: version-update:semver-minor\n  dependency-group: python-dependencies\n- dependency-name: ruff\n  dependency-version: 0.16.5\n  dependency-type: direct:development\n  update-type: version-update:semver-patch\n  dependency-group: python-dependencies\n- dependency-name: hypothesis\n  dependency-version: 6.167.0\n  dependency-type: direct:development\n  update-type: version-update:semver-minor\n  dependency-group: python-dependencies\n- dependency-name: pytest-benchmark\n  dependency-version: 5.3.0\n  dependency-type: direct:development\n  update-type: version-update:semver-minor\n  dependency-group: python-dependencies\n...\n\nSigned-off-by: dependabot[bot] <support@github.com>",
          "timestamp": "2026-09-02T05:35:51Z",
          "url": "https://github.com/ZelAnton/processkit-py/commit/e56827e7c1d0bcfb445cda9595a4cc2f42a7f5a5"
        },
        "date": 1790849203916,
        "tool": "pytest",
        "benches": [
          {
            "name": "benchmarks/test_aoutput_as_completed.py::test_aoutput_as_completed_throughput",
            "value": 11.695592689922728,
            "unit": "iter/sec",
            "range": "stddev: 0.0048740991674995965",
            "extra": "mean: 85.50229360001822 msec\nrounds: 10"
          },
          {
            "name": "benchmarks/test_lifecycle_events.py::test_lifecycle_events_throughput",
            "value": 24.036443521526625,
            "unit": "iter/sec",
            "range": "stddev: 0.002326086185931409",
            "extra": "mean: 41.603492592588296 msec\nrounds: 27"
          },
          {
            "name": "benchmarks/test_output_all.py::test_output_all_concurrency[1]",
            "value": 74.20026150821236,
            "unit": "iter/sec",
            "range": "stddev: 0.0003052612784957527",
            "extra": "mean: 13.477041450714045 msec\nrounds: 71"
          },
          {
            "name": "benchmarks/test_output_all.py::test_output_all_concurrency[10]",
            "value": 18.71231892335777,
            "unit": "iter/sec",
            "range": "stddev: 0.0012445200744122169",
            "extra": "mean: 53.440730894755305 msec\nrounds: 19"
          },
          {
            "name": "benchmarks/test_output_all.py::test_output_all_concurrency[50]",
            "value": 3.6669580864268023,
            "unit": "iter/sec",
            "range": "stddev: 0.0016565733700210571",
            "extra": "mean: 272.7055985999641 msec\nrounds: 5"
          },
          {
            "name": "benchmarks/test_output_all.py::test_aoutput_all_concurrency[1]",
            "value": 70.41845488058902,
            "unit": "iter/sec",
            "range": "stddev: 0.0002886320362491363",
            "extra": "mean: 14.200822805551953 msec\nrounds: 72"
          },
          {
            "name": "benchmarks/test_output_all.py::test_aoutput_all_concurrency[10]",
            "value": 18.794270063880095,
            "unit": "iter/sec",
            "range": "stddev: 0.0009851275013774195",
            "extra": "mean: 53.207706210514516 msec\nrounds: 19"
          },
          {
            "name": "benchmarks/test_output_all.py::test_aoutput_all_concurrency[50]",
            "value": 3.6566593911065413,
            "unit": "iter/sec",
            "range": "stddev: 0.0022267035982878394",
            "extra": "mean: 273.4736526000006 msec\nrounds: 5"
          },
          {
            "name": "benchmarks/test_process_group.py::test_process_group_start_exit",
            "value": 74.21801162408629,
            "unit": "iter/sec",
            "range": "stddev: 0.00024874259323374526",
            "extra": "mean: 13.47381825674599 msec\nrounds: 74"
          },
          {
            "name": "benchmarks/test_pty.py::test_pty_output_relay",
            "value": 52.74953331067491,
            "unit": "iter/sec",
            "range": "stddev: 0.00036206299361486667",
            "extra": "mean: 18.957513692308446 msec\nrounds: 52"
          },
          {
            "name": "benchmarks/test_spawn_capture.py::test_spawn_capture_processkit",
            "value": 73.48208478446553,
            "unit": "iter/sec",
            "range": "stddev: 0.00038768981666061504",
            "extra": "mean: 13.608759236120704 msec\nrounds: 72"
          },
          {
            "name": "benchmarks/test_spawn_capture.py::test_spawn_capture_subprocess",
            "value": 74.94546370520692,
            "unit": "iter/sec",
            "range": "stddev: 0.0006347307151664103",
            "extra": "mean: 13.343035729733216 msec\nrounds: 74"
          },
          {
            "name": "benchmarks/test_spawn_capture.py::test_spawn_capture_asyncio_subprocess",
            "value": 74.28457681587736,
            "unit": "iter/sec",
            "range": "stddev: 0.00020733573397960066",
            "extra": "mean: 13.461744589036455 msec\nrounds: 73"
          },
          {
            "name": "benchmarks/test_streaming_throughput.py::test_stdout_lines_throughput",
            "value": 3.325456714201121,
            "unit": "iter/sec",
            "range": "stddev: 0.011623290176338862",
            "extra": "mean: 300.71057480001855 msec\nrounds: 5"
          },
          {
            "name": "benchmarks/test_supervisor.py::test_live_supervisor_session_restarts",
            "value": 9.185736429255892,
            "unit": "iter/sec",
            "range": "stddev: 0.00046945826693037897",
            "extra": "mean: 108.86443430001691 msec\nrounds: 10"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "dependabot[bot]",
            "username": "dependabot[bot]",
            "email": "49699333+dependabot[bot]@users.noreply.github.com"
          },
          "committer": {
            "name": "Zhelezniakou Anton",
            "username": "ZelAnton",
            "email": "github@zelanton.net"
          },
          "id": "e56827e7c1d0bcfb445cda9595a4cc2f42a7f5a5",
          "message": "Update: Bump the python-dependencies group with 4 updates\n\nBumps the python-dependencies group with 4 updates: [maturin](https://github.com/pyo3/maturin), [ruff](https://github.com/astral-sh/ruff), [hypothesis](https://github.com/HypothesisWorks/hypothesis) and [pytest-benchmark](https://github.com/ionelmc/pytest-benchmark).\n\n\nUpdates `maturin` from 1.14.1 to 1.15.0\n- [Release notes](https://github.com/pyo3/maturin/releases)\n- [Changelog](https://github.com/PyO3/maturin/blob/main/Changelog.md)\n- [Commits](https://github.com/pyo3/maturin/compare/v1.14.1...v1.15.0)\n\nUpdates `ruff` from 0.16.4 to 0.16.5\n- [Release notes](https://github.com/astral-sh/ruff/releases)\n- [Changelog](https://github.com/astral-sh/ruff/blob/main/CHANGELOG.md)\n- [Commits](https://github.com/astral-sh/ruff/compare/0.16.4...0.16.5)\n\nUpdates `hypothesis` from 6.165.10 to 6.167.0\n- [Release notes](https://github.com/HypothesisWorks/hypothesis/releases)\n- [Commits](https://github.com/HypothesisWorks/hypothesis/compare/v6.165.10...v6.167.0)\n\nUpdates `pytest-benchmark` from 5.2.3 to 5.3.0\n- [Release notes](https://github.com/ionelmc/pytest-benchmark/releases)\n- [Changelog](https://github.com/ionelmc/pytest-benchmark/blob/master/CHANGELOG.rst)\n- [Commits](https://github.com/ionelmc/pytest-benchmark/compare/v5.2.3...v5.3.0)\n\n---\nupdated-dependencies:\n- dependency-name: maturin\n  dependency-version: 1.15.0\n  dependency-type: direct:development\n  update-type: version-update:semver-minor\n  dependency-group: python-dependencies\n- dependency-name: ruff\n  dependency-version: 0.16.5\n  dependency-type: direct:development\n  update-type: version-update:semver-patch\n  dependency-group: python-dependencies\n- dependency-name: hypothesis\n  dependency-version: 6.167.0\n  dependency-type: direct:development\n  update-type: version-update:semver-minor\n  dependency-group: python-dependencies\n- dependency-name: pytest-benchmark\n  dependency-version: 5.3.0\n  dependency-type: direct:development\n  update-type: version-update:semver-minor\n  dependency-group: python-dependencies\n...\n\nSigned-off-by: dependabot[bot] <support@github.com>",
          "timestamp": "2026-09-02T05:35:51Z",
          "url": "https://github.com/ZelAnton/processkit-py/commit/e56827e7c1d0bcfb445cda9595a4cc2f42a7f5a5"
        },
        "date": 1790934263295,
        "tool": "pytest",
        "benches": [
          {
            "name": "benchmarks/test_aoutput_as_completed.py::test_aoutput_as_completed_throughput",
            "value": 14.051281382296573,
            "unit": "iter/sec",
            "range": "stddev: 0.0053555457044589146",
            "extra": "mean: 71.16788660000186 msec\nrounds: 15"
          },
          {
            "name": "benchmarks/test_lifecycle_events.py::test_lifecycle_events_throughput",
            "value": 27.048838430550898,
            "unit": "iter/sec",
            "range": "stddev: 0.0014548843489794543",
            "extra": "mean: 36.97016426666693 msec\nrounds: 30"
          },
          {
            "name": "benchmarks/test_output_all.py::test_output_all_concurrency[1]",
            "value": 76.52883449648101,
            "unit": "iter/sec",
            "range": "stddev: 0.0006373968372385172",
            "extra": "mean: 13.066970202531733 msec\nrounds: 79"
          },
          {
            "name": "benchmarks/test_output_all.py::test_output_all_concurrency[10]",
            "value": 21.38676858682839,
            "unit": "iter/sec",
            "range": "stddev: 0.0018499708782474598",
            "extra": "mean: 46.757881909092 msec\nrounds: 22"
          },
          {
            "name": "benchmarks/test_output_all.py::test_output_all_concurrency[50]",
            "value": 4.209604509887297,
            "unit": "iter/sec",
            "range": "stddev: 0.002529967012789839",
            "extra": "mean: 237.552007000005 msec\nrounds: 5"
          },
          {
            "name": "benchmarks/test_output_all.py::test_aoutput_all_concurrency[1]",
            "value": 77.74311087812302,
            "unit": "iter/sec",
            "range": "stddev: 0.0006033580531824728",
            "extra": "mean: 12.86287606329117 msec\nrounds: 79"
          },
          {
            "name": "benchmarks/test_output_all.py::test_aoutput_all_concurrency[10]",
            "value": 21.305041385463863,
            "unit": "iter/sec",
            "range": "stddev: 0.002178795850611549",
            "extra": "mean: 46.9372474761906 msec\nrounds: 21"
          },
          {
            "name": "benchmarks/test_output_all.py::test_aoutput_all_concurrency[50]",
            "value": 4.182795701173531,
            "unit": "iter/sec",
            "range": "stddev: 0.0052921579451541126",
            "extra": "mean: 239.07455000000084 msec\nrounds: 5"
          },
          {
            "name": "benchmarks/test_process_group.py::test_process_group_start_exit",
            "value": 81.06088791322291,
            "unit": "iter/sec",
            "range": "stddev: 0.00040205460442131237",
            "extra": "mean: 12.336405703704076 msec\nrounds: 81"
          },
          {
            "name": "benchmarks/test_pty.py::test_pty_output_relay",
            "value": 57.54872089603184,
            "unit": "iter/sec",
            "range": "stddev: 0.0005623587700130353",
            "extra": "mean: 17.376580824561007 msec\nrounds: 57"
          },
          {
            "name": "benchmarks/test_spawn_capture.py::test_spawn_capture_processkit",
            "value": 81.12768399498133,
            "unit": "iter/sec",
            "range": "stddev: 0.0008283514556184474",
            "extra": "mean: 12.326248584414927 msec\nrounds: 77"
          },
          {
            "name": "benchmarks/test_spawn_capture.py::test_spawn_capture_subprocess",
            "value": 85.45019411844955,
            "unit": "iter/sec",
            "range": "stddev: 0.00019361640065702004",
            "extra": "mean: 11.702723560976558 msec\nrounds: 82"
          },
          {
            "name": "benchmarks/test_spawn_capture.py::test_spawn_capture_asyncio_subprocess",
            "value": 84.31947264095139,
            "unit": "iter/sec",
            "range": "stddev: 0.00017830653252329741",
            "extra": "mean: 11.859656716049367 msec\nrounds: 81"
          },
          {
            "name": "benchmarks/test_streaming_throughput.py::test_stdout_lines_throughput",
            "value": 3.87134212619495,
            "unit": "iter/sec",
            "range": "stddev: 0.004907485031993013",
            "extra": "mean: 258.3083508000044 msec\nrounds: 5"
          },
          {
            "name": "benchmarks/test_supervisor.py::test_live_supervisor_session_restarts",
            "value": 9.976423307406606,
            "unit": "iter/sec",
            "range": "stddev: 0.0014609232880751404",
            "extra": "mean: 100.23632409999976 msec\nrounds: 10"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "dependabot[bot]",
            "username": "dependabot[bot]",
            "email": "49699333+dependabot[bot]@users.noreply.github.com"
          },
          "committer": {
            "name": "Zhelezniakou Anton",
            "username": "ZelAnton",
            "email": "github@zelanton.net"
          },
          "id": "e56827e7c1d0bcfb445cda9595a4cc2f42a7f5a5",
          "message": "Update: Bump the python-dependencies group with 4 updates\n\nBumps the python-dependencies group with 4 updates: [maturin](https://github.com/pyo3/maturin), [ruff](https://github.com/astral-sh/ruff), [hypothesis](https://github.com/HypothesisWorks/hypothesis) and [pytest-benchmark](https://github.com/ionelmc/pytest-benchmark).\n\n\nUpdates `maturin` from 1.14.1 to 1.15.0\n- [Release notes](https://github.com/pyo3/maturin/releases)\n- [Changelog](https://github.com/PyO3/maturin/blob/main/Changelog.md)\n- [Commits](https://github.com/pyo3/maturin/compare/v1.14.1...v1.15.0)\n\nUpdates `ruff` from 0.16.4 to 0.16.5\n- [Release notes](https://github.com/astral-sh/ruff/releases)\n- [Changelog](https://github.com/astral-sh/ruff/blob/main/CHANGELOG.md)\n- [Commits](https://github.com/astral-sh/ruff/compare/0.16.4...0.16.5)\n\nUpdates `hypothesis` from 6.165.10 to 6.167.0\n- [Release notes](https://github.com/HypothesisWorks/hypothesis/releases)\n- [Commits](https://github.com/HypothesisWorks/hypothesis/compare/v6.165.10...v6.167.0)\n\nUpdates `pytest-benchmark` from 5.2.3 to 5.3.0\n- [Release notes](https://github.com/ionelmc/pytest-benchmark/releases)\n- [Changelog](https://github.com/ionelmc/pytest-benchmark/blob/master/CHANGELOG.rst)\n- [Commits](https://github.com/ionelmc/pytest-benchmark/compare/v5.2.3...v5.3.0)\n\n---\nupdated-dependencies:\n- dependency-name: maturin\n  dependency-version: 1.15.0\n  dependency-type: direct:development\n  update-type: version-update:semver-minor\n  dependency-group: python-dependencies\n- dependency-name: ruff\n  dependency-version: 0.16.5\n  dependency-type: direct:development\n  update-type: version-update:semver-patch\n  dependency-group: python-dependencies\n- dependency-name: hypothesis\n  dependency-version: 6.167.0\n  dependency-type: direct:development\n  update-type: version-update:semver-minor\n  dependency-group: python-dependencies\n- dependency-name: pytest-benchmark\n  dependency-version: 5.3.0\n  dependency-type: direct:development\n  update-type: version-update:semver-minor\n  dependency-group: python-dependencies\n...\n\nSigned-off-by: dependabot[bot] <support@github.com>",
          "timestamp": "2026-09-02T05:35:51Z",
          "url": "https://github.com/ZelAnton/processkit-py/commit/e56827e7c1d0bcfb445cda9595a4cc2f42a7f5a5"
        },
        "date": 1791018506015,
        "tool": "pytest",
        "benches": [
          {
            "name": "benchmarks/test_aoutput_as_completed.py::test_aoutput_as_completed_throughput",
            "value": 11.440382174051303,
            "unit": "iter/sec",
            "range": "stddev: 0.0024267932872469897",
            "extra": "mean: 87.40966733333148 msec\nrounds: 12"
          },
          {
            "name": "benchmarks/test_lifecycle_events.py::test_lifecycle_events_throughput",
            "value": 18.825547318490297,
            "unit": "iter/sec",
            "range": "stddev: 0.005446670423804161",
            "extra": "mean: 53.11930554166722 msec\nrounds: 24"
          },
          {
            "name": "benchmarks/test_output_all.py::test_output_all_concurrency[1]",
            "value": 67.26041818347436,
            "unit": "iter/sec",
            "range": "stddev: 0.0003331634695672643",
            "extra": "mean: 14.867585230769446 msec\nrounds: 65"
          },
          {
            "name": "benchmarks/test_output_all.py::test_output_all_concurrency[10]",
            "value": 17.643893457148682,
            "unit": "iter/sec",
            "range": "stddev: 0.0011830315044411902",
            "extra": "mean: 56.676832833335624 msec\nrounds: 18"
          },
          {
            "name": "benchmarks/test_output_all.py::test_output_all_concurrency[50]",
            "value": 3.38674346310663,
            "unit": "iter/sec",
            "range": "stddev: 0.0009982465167441292",
            "extra": "mean: 295.2688950000095 msec\nrounds: 5"
          },
          {
            "name": "benchmarks/test_output_all.py::test_aoutput_all_concurrency[1]",
            "value": 65.67493579750733,
            "unit": "iter/sec",
            "range": "stddev: 0.0005502276719344651",
            "extra": "mean: 15.226508984847074 msec\nrounds: 66"
          },
          {
            "name": "benchmarks/test_output_all.py::test_aoutput_all_concurrency[10]",
            "value": 17.51359458525151,
            "unit": "iter/sec",
            "range": "stddev: 0.0011277975728420013",
            "extra": "mean: 57.09850111764701 msec\nrounds: 17"
          },
          {
            "name": "benchmarks/test_output_all.py::test_aoutput_all_concurrency[50]",
            "value": 3.3486812144611355,
            "unit": "iter/sec",
            "range": "stddev: 0.003196212281394226",
            "extra": "mean: 298.6250216000087 msec\nrounds: 5"
          },
          {
            "name": "benchmarks/test_process_group.py::test_process_group_start_exit",
            "value": 65.5309423952536,
            "unit": "iter/sec",
            "range": "stddev: 0.0005784442479605355",
            "extra": "mean: 15.259966718751627 msec\nrounds: 64"
          },
          {
            "name": "benchmarks/test_pty.py::test_pty_output_relay",
            "value": 46.26572207936025,
            "unit": "iter/sec",
            "range": "stddev: 0.0006277257509816168",
            "extra": "mean: 21.614274133335385 msec\nrounds: 45"
          },
          {
            "name": "benchmarks/test_spawn_capture.py::test_spawn_capture_processkit",
            "value": 67.22129218296232,
            "unit": "iter/sec",
            "range": "stddev: 0.00023086972980000786",
            "extra": "mean: 14.876238875001224 msec\nrounds: 64"
          },
          {
            "name": "benchmarks/test_spawn_capture.py::test_spawn_capture_subprocess",
            "value": 69.38384830912548,
            "unit": "iter/sec",
            "range": "stddev: 0.00012678736647798246",
            "extra": "mean: 14.412576188404906 msec\nrounds: 69"
          },
          {
            "name": "benchmarks/test_spawn_capture.py::test_spawn_capture_asyncio_subprocess",
            "value": 66.5551504800834,
            "unit": "iter/sec",
            "range": "stddev: 0.000407137533678902",
            "extra": "mean: 15.025133183332667 msec\nrounds: 60"
          },
          {
            "name": "benchmarks/test_streaming_throughput.py::test_stdout_lines_throughput",
            "value": 2.3820797274071475,
            "unit": "iter/sec",
            "range": "stddev: 0.019881101723473484",
            "extra": "mean: 419.8012301999995 msec\nrounds: 5"
          },
          {
            "name": "benchmarks/test_supervisor.py::test_live_supervisor_session_restarts",
            "value": 8.49260084086152,
            "unit": "iter/sec",
            "range": "stddev: 0.001775347474799924",
            "extra": "mean: 117.74955855555744 msec\nrounds: 9"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "dependabot[bot]",
            "username": "dependabot[bot]",
            "email": "49699333+dependabot[bot]@users.noreply.github.com"
          },
          "committer": {
            "name": "Zhelezniakou Anton",
            "username": "ZelAnton",
            "email": "github@zelanton.net"
          },
          "id": "e56827e7c1d0bcfb445cda9595a4cc2f42a7f5a5",
          "message": "Update: Bump the python-dependencies group with 4 updates\n\nBumps the python-dependencies group with 4 updates: [maturin](https://github.com/pyo3/maturin), [ruff](https://github.com/astral-sh/ruff), [hypothesis](https://github.com/HypothesisWorks/hypothesis) and [pytest-benchmark](https://github.com/ionelmc/pytest-benchmark).\n\n\nUpdates `maturin` from 1.14.1 to 1.15.0\n- [Release notes](https://github.com/pyo3/maturin/releases)\n- [Changelog](https://github.com/PyO3/maturin/blob/main/Changelog.md)\n- [Commits](https://github.com/pyo3/maturin/compare/v1.14.1...v1.15.0)\n\nUpdates `ruff` from 0.16.4 to 0.16.5\n- [Release notes](https://github.com/astral-sh/ruff/releases)\n- [Changelog](https://github.com/astral-sh/ruff/blob/main/CHANGELOG.md)\n- [Commits](https://github.com/astral-sh/ruff/compare/0.16.4...0.16.5)\n\nUpdates `hypothesis` from 6.165.10 to 6.167.0\n- [Release notes](https://github.com/HypothesisWorks/hypothesis/releases)\n- [Commits](https://github.com/HypothesisWorks/hypothesis/compare/v6.165.10...v6.167.0)\n\nUpdates `pytest-benchmark` from 5.2.3 to 5.3.0\n- [Release notes](https://github.com/ionelmc/pytest-benchmark/releases)\n- [Changelog](https://github.com/ionelmc/pytest-benchmark/blob/master/CHANGELOG.rst)\n- [Commits](https://github.com/ionelmc/pytest-benchmark/compare/v5.2.3...v5.3.0)\n\n---\nupdated-dependencies:\n- dependency-name: maturin\n  dependency-version: 1.15.0\n  dependency-type: direct:development\n  update-type: version-update:semver-minor\n  dependency-group: python-dependencies\n- dependency-name: ruff\n  dependency-version: 0.16.5\n  dependency-type: direct:development\n  update-type: version-update:semver-patch\n  dependency-group: python-dependencies\n- dependency-name: hypothesis\n  dependency-version: 6.167.0\n  dependency-type: direct:development\n  update-type: version-update:semver-minor\n  dependency-group: python-dependencies\n- dependency-name: pytest-benchmark\n  dependency-version: 5.3.0\n  dependency-type: direct:development\n  update-type: version-update:semver-minor\n  dependency-group: python-dependencies\n...\n\nSigned-off-by: dependabot[bot] <support@github.com>",
          "timestamp": "2026-09-02T05:35:51Z",
          "url": "https://github.com/ZelAnton/processkit-py/commit/e56827e7c1d0bcfb445cda9595a4cc2f42a7f5a5"
        },
        "date": 1791107149822,
        "tool": "pytest",
        "benches": [
          {
            "name": "benchmarks/test_aoutput_as_completed.py::test_aoutput_as_completed_throughput",
            "value": 17.490213890099692,
            "unit": "iter/sec",
            "range": "stddev: 0.0016494766189287125",
            "extra": "mean: 57.17482966666568 msec\nrounds: 18"
          },
          {
            "name": "benchmarks/test_lifecycle_events.py::test_lifecycle_events_throughput",
            "value": 38.319636903583216,
            "unit": "iter/sec",
            "range": "stddev: 0.001101941791840703",
            "extra": "mean: 26.096280675000116 msec\nrounds: 40"
          },
          {
            "name": "benchmarks/test_output_all.py::test_output_all_concurrency[1]",
            "value": 96.83661615394142,
            "unit": "iter/sec",
            "range": "stddev: 0.0003861960878509776",
            "extra": "mean: 10.326672282830467 msec\nrounds: 99"
          },
          {
            "name": "benchmarks/test_output_all.py::test_output_all_concurrency[10]",
            "value": 26.43933072536099,
            "unit": "iter/sec",
            "range": "stddev: 0.0018692599994373502",
            "extra": "mean: 37.82243999999537 msec\nrounds: 25"
          },
          {
            "name": "benchmarks/test_output_all.py::test_output_all_concurrency[50]",
            "value": 4.994963548284399,
            "unit": "iter/sec",
            "range": "stddev: 0.004356937253147844",
            "extra": "mean: 200.2016612000034 msec\nrounds: 5"
          },
          {
            "name": "benchmarks/test_output_all.py::test_aoutput_all_concurrency[1]",
            "value": 96.12043750285434,
            "unit": "iter/sec",
            "range": "stddev: 0.0005304664203402847",
            "extra": "mean: 10.403614735631061 msec\nrounds: 87"
          },
          {
            "name": "benchmarks/test_output_all.py::test_aoutput_all_concurrency[10]",
            "value": 27.196921557564416,
            "unit": "iter/sec",
            "range": "stddev: 0.0012466193671117603",
            "extra": "mean: 36.768867310346934 msec\nrounds: 29"
          },
          {
            "name": "benchmarks/test_output_all.py::test_aoutput_all_concurrency[50]",
            "value": 4.78301830294196,
            "unit": "iter/sec",
            "range": "stddev: 0.005316809046300573",
            "extra": "mean: 209.0730029999918 msec\nrounds: 5"
          },
          {
            "name": "benchmarks/test_process_group.py::test_process_group_start_exit",
            "value": 95.53229753862688,
            "unit": "iter/sec",
            "range": "stddev: 0.0005265095891369178",
            "extra": "mean: 10.467664086019358 msec\nrounds: 93"
          },
          {
            "name": "benchmarks/test_pty.py::test_pty_output_relay",
            "value": 69.96043954020708,
            "unit": "iter/sec",
            "range": "stddev: 0.0006135476574037413",
            "extra": "mean: 14.293792414287054 msec\nrounds: 70"
          },
          {
            "name": "benchmarks/test_spawn_capture.py::test_spawn_capture_processkit",
            "value": 97.86645909513878,
            "unit": "iter/sec",
            "range": "stddev: 0.00031386648600741025",
            "extra": "mean: 10.218005323232052 msec\nrounds: 99"
          },
          {
            "name": "benchmarks/test_spawn_capture.py::test_spawn_capture_subprocess",
            "value": 96.75080386387296,
            "unit": "iter/sec",
            "range": "stddev: 0.0013143276887195208",
            "extra": "mean: 10.335831435643534 msec\nrounds: 101"
          },
          {
            "name": "benchmarks/test_spawn_capture.py::test_spawn_capture_asyncio_subprocess",
            "value": 92.79770636808479,
            "unit": "iter/sec",
            "range": "stddev: 0.00206826090986785",
            "extra": "mean: 10.776128410259098 msec\nrounds: 78"
          },
          {
            "name": "benchmarks/test_streaming_throughput.py::test_stdout_lines_throughput",
            "value": 5.962823684541638,
            "unit": "iter/sec",
            "range": "stddev: 0.0024573919433578096",
            "extra": "mean: 167.70578050000987 msec\nrounds: 6"
          },
          {
            "name": "benchmarks/test_supervisor.py::test_live_supervisor_session_restarts",
            "value": 11.464709119812197,
            "unit": "iter/sec",
            "range": "stddev: 0.0037256593295398022",
            "extra": "mean: 87.22419291666957 msec\nrounds: 12"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "dependabot[bot]",
            "username": "dependabot[bot]",
            "email": "49699333+dependabot[bot]@users.noreply.github.com"
          },
          "committer": {
            "name": "Zhelezniakou Anton",
            "username": "ZelAnton",
            "email": "github@zelanton.net"
          },
          "id": "e56827e7c1d0bcfb445cda9595a4cc2f42a7f5a5",
          "message": "Update: Bump the python-dependencies group with 4 updates\n\nBumps the python-dependencies group with 4 updates: [maturin](https://github.com/pyo3/maturin), [ruff](https://github.com/astral-sh/ruff), [hypothesis](https://github.com/HypothesisWorks/hypothesis) and [pytest-benchmark](https://github.com/ionelmc/pytest-benchmark).\n\n\nUpdates `maturin` from 1.14.1 to 1.15.0\n- [Release notes](https://github.com/pyo3/maturin/releases)\n- [Changelog](https://github.com/PyO3/maturin/blob/main/Changelog.md)\n- [Commits](https://github.com/pyo3/maturin/compare/v1.14.1...v1.15.0)\n\nUpdates `ruff` from 0.16.4 to 0.16.5\n- [Release notes](https://github.com/astral-sh/ruff/releases)\n- [Changelog](https://github.com/astral-sh/ruff/blob/main/CHANGELOG.md)\n- [Commits](https://github.com/astral-sh/ruff/compare/0.16.4...0.16.5)\n\nUpdates `hypothesis` from 6.165.10 to 6.167.0\n- [Release notes](https://github.com/HypothesisWorks/hypothesis/releases)\n- [Commits](https://github.com/HypothesisWorks/hypothesis/compare/v6.165.10...v6.167.0)\n\nUpdates `pytest-benchmark` from 5.2.3 to 5.3.0\n- [Release notes](https://github.com/ionelmc/pytest-benchmark/releases)\n- [Changelog](https://github.com/ionelmc/pytest-benchmark/blob/master/CHANGELOG.rst)\n- [Commits](https://github.com/ionelmc/pytest-benchmark/compare/v5.2.3...v5.3.0)\n\n---\nupdated-dependencies:\n- dependency-name: maturin\n  dependency-version: 1.15.0\n  dependency-type: direct:development\n  update-type: version-update:semver-minor\n  dependency-group: python-dependencies\n- dependency-name: ruff\n  dependency-version: 0.16.5\n  dependency-type: direct:development\n  update-type: version-update:semver-patch\n  dependency-group: python-dependencies\n- dependency-name: hypothesis\n  dependency-version: 6.167.0\n  dependency-type: direct:development\n  update-type: version-update:semver-minor\n  dependency-group: python-dependencies\n- dependency-name: pytest-benchmark\n  dependency-version: 5.3.0\n  dependency-type: direct:development\n  update-type: version-update:semver-minor\n  dependency-group: python-dependencies\n...\n\nSigned-off-by: dependabot[bot] <support@github.com>",
          "timestamp": "2026-09-02T05:35:51Z",
          "url": "https://github.com/ZelAnton/processkit-py/commit/e56827e7c1d0bcfb445cda9595a4cc2f42a7f5a5"
        },
        "date": 1791195840677,
        "tool": "pytest",
        "benches": [
          {
            "name": "benchmarks/test_aoutput_as_completed.py::test_aoutput_as_completed_throughput",
            "value": 11.086229424152359,
            "unit": "iter/sec",
            "range": "stddev: 0.007277307934127863",
            "extra": "mean: 90.20199399999869 msec\nrounds: 11"
          },
          {
            "name": "benchmarks/test_lifecycle_events.py::test_lifecycle_events_throughput",
            "value": 19.32838646189751,
            "unit": "iter/sec",
            "range": "stddev: 0.005455968139965116",
            "extra": "mean: 51.73737611110596 msec\nrounds: 18"
          },
          {
            "name": "benchmarks/test_output_all.py::test_output_all_concurrency[1]",
            "value": 69.05962628335385,
            "unit": "iter/sec",
            "range": "stddev: 0.00020617756467474779",
            "extra": "mean: 14.480240537314351 msec\nrounds: 67"
          },
          {
            "name": "benchmarks/test_output_all.py::test_output_all_concurrency[10]",
            "value": 18.301632683641078,
            "unit": "iter/sec",
            "range": "stddev: 0.0009404794015147357",
            "extra": "mean: 54.6399338947421 msec\nrounds: 19"
          },
          {
            "name": "benchmarks/test_output_all.py::test_output_all_concurrency[50]",
            "value": 3.453370958436321,
            "unit": "iter/sec",
            "range": "stddev: 0.0061639751366067055",
            "extra": "mean: 289.57213459998457 msec\nrounds: 5"
          },
          {
            "name": "benchmarks/test_output_all.py::test_aoutput_all_concurrency[1]",
            "value": 66.94264565350284,
            "unit": "iter/sec",
            "range": "stddev: 0.00039293665506975607",
            "extra": "mean: 14.93816072307674 msec\nrounds: 65"
          },
          {
            "name": "benchmarks/test_output_all.py::test_aoutput_all_concurrency[10]",
            "value": 17.650938915220916,
            "unit": "iter/sec",
            "range": "stddev: 0.001644322286810931",
            "extra": "mean: 56.65420999999445 msec\nrounds: 19"
          },
          {
            "name": "benchmarks/test_output_all.py::test_aoutput_all_concurrency[50]",
            "value": 3.396245627335602,
            "unit": "iter/sec",
            "range": "stddev: 0.004499670149671519",
            "extra": "mean: 294.4427787999871 msec\nrounds: 5"
          },
          {
            "name": "benchmarks/test_process_group.py::test_process_group_start_exit",
            "value": 68.56704728691979,
            "unit": "iter/sec",
            "range": "stddev: 0.00028429242821599284",
            "extra": "mean: 14.58426517647006 msec\nrounds: 68"
          },
          {
            "name": "benchmarks/test_pty.py::test_pty_output_relay",
            "value": 49.47260114895876,
            "unit": "iter/sec",
            "range": "stddev: 0.00079901123209527",
            "extra": "mean: 20.213208458335668 msec\nrounds: 48"
          },
          {
            "name": "benchmarks/test_spawn_capture.py::test_spawn_capture_processkit",
            "value": 68.80415106129026,
            "unit": "iter/sec",
            "range": "stddev: 0.00023239518342303478",
            "extra": "mean: 14.534006808821854 msec\nrounds: 68"
          },
          {
            "name": "benchmarks/test_spawn_capture.py::test_spawn_capture_subprocess",
            "value": 68.79691638740898,
            "unit": "iter/sec",
            "range": "stddev: 0.00043146958315782013",
            "extra": "mean: 14.535535202897803 msec\nrounds: 69"
          },
          {
            "name": "benchmarks/test_spawn_capture.py::test_spawn_capture_asyncio_subprocess",
            "value": 68.44868674826857,
            "unit": "iter/sec",
            "range": "stddev: 0.00014875047600249467",
            "extra": "mean: 14.60948408955845 msec\nrounds: 67"
          },
          {
            "name": "benchmarks/test_streaming_throughput.py::test_stdout_lines_throughput",
            "value": 2.622865144685089,
            "unit": "iter/sec",
            "range": "stddev: 0.05276231371376137",
            "extra": "mean: 381.2624534000065 msec\nrounds: 5"
          },
          {
            "name": "benchmarks/test_supervisor.py::test_live_supervisor_session_restarts",
            "value": 8.718260425813877,
            "unit": "iter/sec",
            "range": "stddev: 0.0010654917979220568",
            "extra": "mean: 114.70178122221517 msec\nrounds: 9"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "dependabot[bot]",
            "username": "dependabot[bot]",
            "email": "49699333+dependabot[bot]@users.noreply.github.com"
          },
          "committer": {
            "name": "Zhelezniakou Anton",
            "username": "ZelAnton",
            "email": "github@zelanton.net"
          },
          "id": "e56827e7c1d0bcfb445cda9595a4cc2f42a7f5a5",
          "message": "Update: Bump the python-dependencies group with 4 updates\n\nBumps the python-dependencies group with 4 updates: [maturin](https://github.com/pyo3/maturin), [ruff](https://github.com/astral-sh/ruff), [hypothesis](https://github.com/HypothesisWorks/hypothesis) and [pytest-benchmark](https://github.com/ionelmc/pytest-benchmark).\n\n\nUpdates `maturin` from 1.14.1 to 1.15.0\n- [Release notes](https://github.com/pyo3/maturin/releases)\n- [Changelog](https://github.com/PyO3/maturin/blob/main/Changelog.md)\n- [Commits](https://github.com/pyo3/maturin/compare/v1.14.1...v1.15.0)\n\nUpdates `ruff` from 0.16.4 to 0.16.5\n- [Release notes](https://github.com/astral-sh/ruff/releases)\n- [Changelog](https://github.com/astral-sh/ruff/blob/main/CHANGELOG.md)\n- [Commits](https://github.com/astral-sh/ruff/compare/0.16.4...0.16.5)\n\nUpdates `hypothesis` from 6.165.10 to 6.167.0\n- [Release notes](https://github.com/HypothesisWorks/hypothesis/releases)\n- [Commits](https://github.com/HypothesisWorks/hypothesis/compare/v6.165.10...v6.167.0)\n\nUpdates `pytest-benchmark` from 5.2.3 to 5.3.0\n- [Release notes](https://github.com/ionelmc/pytest-benchmark/releases)\n- [Changelog](https://github.com/ionelmc/pytest-benchmark/blob/master/CHANGELOG.rst)\n- [Commits](https://github.com/ionelmc/pytest-benchmark/compare/v5.2.3...v5.3.0)\n\n---\nupdated-dependencies:\n- dependency-name: maturin\n  dependency-version: 1.15.0\n  dependency-type: direct:development\n  update-type: version-update:semver-minor\n  dependency-group: python-dependencies\n- dependency-name: ruff\n  dependency-version: 0.16.5\n  dependency-type: direct:development\n  update-type: version-update:semver-patch\n  dependency-group: python-dependencies\n- dependency-name: hypothesis\n  dependency-version: 6.167.0\n  dependency-type: direct:development\n  update-type: version-update:semver-minor\n  dependency-group: python-dependencies\n- dependency-name: pytest-benchmark\n  dependency-version: 5.3.0\n  dependency-type: direct:development\n  update-type: version-update:semver-minor\n  dependency-group: python-dependencies\n...\n\nSigned-off-by: dependabot[bot] <support@github.com>",
          "timestamp": "2026-09-02T05:35:51Z",
          "url": "https://github.com/ZelAnton/processkit-py/commit/e56827e7c1d0bcfb445cda9595a4cc2f42a7f5a5"
        },
        "date": 1791281729511,
        "tool": "pytest",
        "benches": [
          {
            "name": "benchmarks/test_aoutput_as_completed.py::test_aoutput_as_completed_throughput",
            "value": 16.585881197213794,
            "unit": "iter/sec",
            "range": "stddev: 0.00501338803397629",
            "extra": "mean: 60.29224423529493 msec\nrounds: 17"
          },
          {
            "name": "benchmarks/test_lifecycle_events.py::test_lifecycle_events_throughput",
            "value": 38.95488712431814,
            "unit": "iter/sec",
            "range": "stddev: 0.0008396919060447944",
            "extra": "mean: 25.670720000000607 msec\nrounds: 35"
          },
          {
            "name": "benchmarks/test_output_all.py::test_output_all_concurrency[1]",
            "value": 94.80572169803051,
            "unit": "iter/sec",
            "range": "stddev: 0.00026158747883166245",
            "extra": "mean: 10.54788658415723 msec\nrounds: 101"
          },
          {
            "name": "benchmarks/test_output_all.py::test_output_all_concurrency[10]",
            "value": 25.51174703963347,
            "unit": "iter/sec",
            "range": "stddev: 0.0012412681573370954",
            "extra": "mean: 39.19762917241466 msec\nrounds: 29"
          },
          {
            "name": "benchmarks/test_output_all.py::test_output_all_concurrency[50]",
            "value": 4.681158018316988,
            "unit": "iter/sec",
            "range": "stddev: 0.003569742222345393",
            "extra": "mean: 213.62235499999827 msec\nrounds: 5"
          },
          {
            "name": "benchmarks/test_output_all.py::test_aoutput_all_concurrency[1]",
            "value": 95.10638708924452,
            "unit": "iter/sec",
            "range": "stddev: 0.00035303205424112605",
            "extra": "mean: 10.514540932583579 msec\nrounds: 89"
          },
          {
            "name": "benchmarks/test_output_all.py::test_aoutput_all_concurrency[10]",
            "value": 26.09465947882658,
            "unit": "iter/sec",
            "range": "stddev: 0.0017262516550614455",
            "extra": "mean: 38.322017607143266 msec\nrounds: 28"
          },
          {
            "name": "benchmarks/test_output_all.py::test_aoutput_all_concurrency[50]",
            "value": 4.806678851808958,
            "unit": "iter/sec",
            "range": "stddev: 0.004153969626859955",
            "extra": "mean: 208.04385540000396 msec\nrounds: 5"
          },
          {
            "name": "benchmarks/test_process_group.py::test_process_group_start_exit",
            "value": 96.23181223100491,
            "unit": "iter/sec",
            "range": "stddev: 0.0004607745235474191",
            "extra": "mean: 10.391574021275785 msec\nrounds: 94"
          },
          {
            "name": "benchmarks/test_pty.py::test_pty_output_relay",
            "value": 66.1987999631446,
            "unit": "iter/sec",
            "range": "stddev: 0.0007957081760166242",
            "extra": "mean: 15.106014014706282 msec\nrounds: 68"
          },
          {
            "name": "benchmarks/test_spawn_capture.py::test_spawn_capture_processkit",
            "value": 92.82723130955611,
            "unit": "iter/sec",
            "range": "stddev: 0.0003656858296159011",
            "extra": "mean: 10.77270091860485 msec\nrounds: 86"
          },
          {
            "name": "benchmarks/test_spawn_capture.py::test_spawn_capture_subprocess",
            "value": 97.41546492200364,
            "unit": "iter/sec",
            "range": "stddev: 0.00033245614882093834",
            "extra": "mean: 10.26531055208387 msec\nrounds: 96"
          },
          {
            "name": "benchmarks/test_spawn_capture.py::test_spawn_capture_asyncio_subprocess",
            "value": 97.63216930511003,
            "unit": "iter/sec",
            "range": "stddev: 0.00022891993783974055",
            "extra": "mean: 10.242525666667333 msec\nrounds: 93"
          },
          {
            "name": "benchmarks/test_streaming_throughput.py::test_stdout_lines_throughput",
            "value": 5.809362060193749,
            "unit": "iter/sec",
            "range": "stddev: 0.0027150238404952854",
            "extra": "mean: 172.13594016666414 msec\nrounds: 6"
          },
          {
            "name": "benchmarks/test_supervisor.py::test_live_supervisor_session_restarts",
            "value": 11.440306415489372,
            "unit": "iter/sec",
            "range": "stddev: 0.002333612573802861",
            "extra": "mean: 87.41024616666475 msec\nrounds: 12"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "dependabot[bot]",
            "username": "dependabot[bot]",
            "email": "49699333+dependabot[bot]@users.noreply.github.com"
          },
          "committer": {
            "name": "Zhelezniakou Anton",
            "username": "ZelAnton",
            "email": "github@zelanton.net"
          },
          "id": "e56827e7c1d0bcfb445cda9595a4cc2f42a7f5a5",
          "message": "Update: Bump the python-dependencies group with 4 updates\n\nBumps the python-dependencies group with 4 updates: [maturin](https://github.com/pyo3/maturin), [ruff](https://github.com/astral-sh/ruff), [hypothesis](https://github.com/HypothesisWorks/hypothesis) and [pytest-benchmark](https://github.com/ionelmc/pytest-benchmark).\n\n\nUpdates `maturin` from 1.14.1 to 1.15.0\n- [Release notes](https://github.com/pyo3/maturin/releases)\n- [Changelog](https://github.com/PyO3/maturin/blob/main/Changelog.md)\n- [Commits](https://github.com/pyo3/maturin/compare/v1.14.1...v1.15.0)\n\nUpdates `ruff` from 0.16.4 to 0.16.5\n- [Release notes](https://github.com/astral-sh/ruff/releases)\n- [Changelog](https://github.com/astral-sh/ruff/blob/main/CHANGELOG.md)\n- [Commits](https://github.com/astral-sh/ruff/compare/0.16.4...0.16.5)\n\nUpdates `hypothesis` from 6.165.10 to 6.167.0\n- [Release notes](https://github.com/HypothesisWorks/hypothesis/releases)\n- [Commits](https://github.com/HypothesisWorks/hypothesis/compare/v6.165.10...v6.167.0)\n\nUpdates `pytest-benchmark` from 5.2.3 to 5.3.0\n- [Release notes](https://github.com/ionelmc/pytest-benchmark/releases)\n- [Changelog](https://github.com/ionelmc/pytest-benchmark/blob/master/CHANGELOG.rst)\n- [Commits](https://github.com/ionelmc/pytest-benchmark/compare/v5.2.3...v5.3.0)\n\n---\nupdated-dependencies:\n- dependency-name: maturin\n  dependency-version: 1.15.0\n  dependency-type: direct:development\n  update-type: version-update:semver-minor\n  dependency-group: python-dependencies\n- dependency-name: ruff\n  dependency-version: 0.16.5\n  dependency-type: direct:development\n  update-type: version-update:semver-patch\n  dependency-group: python-dependencies\n- dependency-name: hypothesis\n  dependency-version: 6.167.0\n  dependency-type: direct:development\n  update-type: version-update:semver-minor\n  dependency-group: python-dependencies\n- dependency-name: pytest-benchmark\n  dependency-version: 5.3.0\n  dependency-type: direct:development\n  update-type: version-update:semver-minor\n  dependency-group: python-dependencies\n...\n\nSigned-off-by: dependabot[bot] <support@github.com>",
          "timestamp": "2026-09-02T05:35:51Z",
          "url": "https://github.com/ZelAnton/processkit-py/commit/e56827e7c1d0bcfb445cda9595a4cc2f42a7f5a5"
        },
        "date": 1791370135143,
        "tool": "pytest",
        "benches": [
          {
            "name": "benchmarks/test_aoutput_as_completed.py::test_aoutput_as_completed_throughput",
            "value": 10.675790054503777,
            "unit": "iter/sec",
            "range": "stddev: 0.009819964681685299",
            "extra": "mean: 93.6698824999965 msec\nrounds: 10"
          },
          {
            "name": "benchmarks/test_lifecycle_events.py::test_lifecycle_events_throughput",
            "value": 18.94617363650552,
            "unit": "iter/sec",
            "range": "stddev: 0.005131318328047672",
            "extra": "mean: 52.78110605263314 msec\nrounds: 19"
          },
          {
            "name": "benchmarks/test_output_all.py::test_output_all_concurrency[1]",
            "value": 63.32221475865276,
            "unit": "iter/sec",
            "range": "stddev: 0.0004632489991140732",
            "extra": "mean: 15.79224611475475 msec\nrounds: 61"
          },
          {
            "name": "benchmarks/test_output_all.py::test_output_all_concurrency[10]",
            "value": 17.307276217473365,
            "unit": "iter/sec",
            "range": "stddev: 0.0016357722047914435",
            "extra": "mean: 57.77916683333473 msec\nrounds: 18"
          },
          {
            "name": "benchmarks/test_output_all.py::test_output_all_concurrency[50]",
            "value": 3.4112545213048624,
            "unit": "iter/sec",
            "range": "stddev: 0.005799001132143353",
            "extra": "mean: 293.14728460000197 msec\nrounds: 5"
          },
          {
            "name": "benchmarks/test_output_all.py::test_aoutput_all_concurrency[1]",
            "value": 68.10553477645618,
            "unit": "iter/sec",
            "range": "stddev: 0.00029313171227491686",
            "extra": "mean: 14.683094454544921 msec\nrounds: 66"
          },
          {
            "name": "benchmarks/test_output_all.py::test_aoutput_all_concurrency[10]",
            "value": 18.02162761112215,
            "unit": "iter/sec",
            "range": "stddev: 0.0011951215625658374",
            "extra": "mean: 55.48888377778067 msec\nrounds: 18"
          },
          {
            "name": "benchmarks/test_output_all.py::test_aoutput_all_concurrency[50]",
            "value": 3.4857256206963627,
            "unit": "iter/sec",
            "range": "stddev: 0.0017380142840860537",
            "extra": "mean: 286.8843130000073 msec\nrounds: 5"
          },
          {
            "name": "benchmarks/test_process_group.py::test_process_group_start_exit",
            "value": 66.00869512738089,
            "unit": "iter/sec",
            "range": "stddev: 0.0004842766729606777",
            "extra": "mean: 15.149519287879281 msec\nrounds: 66"
          },
          {
            "name": "benchmarks/test_pty.py::test_pty_output_relay",
            "value": 44.71029483823751,
            "unit": "iter/sec",
            "range": "stddev: 0.0006814874020243247",
            "extra": "mean: 22.366213500000715 msec\nrounds: 46"
          },
          {
            "name": "benchmarks/test_spawn_capture.py::test_spawn_capture_processkit",
            "value": 60.79736159789412,
            "unit": "iter/sec",
            "range": "stddev: 0.0016226506294595776",
            "extra": "mean: 16.44808218182017 msec\nrounds: 66"
          },
          {
            "name": "benchmarks/test_spawn_capture.py::test_spawn_capture_subprocess",
            "value": 64.0714340422093,
            "unit": "iter/sec",
            "range": "stddev: 0.0005237021983231324",
            "extra": "mean: 15.60757949230877 msec\nrounds: 65"
          },
          {
            "name": "benchmarks/test_spawn_capture.py::test_spawn_capture_asyncio_subprocess",
            "value": 63.42555225286652,
            "unit": "iter/sec",
            "range": "stddev: 0.0005490134175363709",
            "extra": "mean: 15.76651624590001 msec\nrounds: 61"
          },
          {
            "name": "benchmarks/test_streaming_throughput.py::test_stdout_lines_throughput",
            "value": 2.501828656616313,
            "unit": "iter/sec",
            "range": "stddev: 0.03429518803817421",
            "extra": "mean: 399.70762880000166 msec\nrounds: 5"
          },
          {
            "name": "benchmarks/test_supervisor.py::test_live_supervisor_session_restarts",
            "value": 8.307699603130816,
            "unit": "iter/sec",
            "range": "stddev: 0.0018398934285349367",
            "extra": "mean: 120.37026466666451 msec\nrounds: 9"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "dependabot[bot]",
            "username": "dependabot[bot]",
            "email": "49699333+dependabot[bot]@users.noreply.github.com"
          },
          "committer": {
            "name": "Zhelezniakou Anton",
            "username": "ZelAnton",
            "email": "github@zelanton.net"
          },
          "id": "e56827e7c1d0bcfb445cda9595a4cc2f42a7f5a5",
          "message": "Update: Bump the python-dependencies group with 4 updates\n\nBumps the python-dependencies group with 4 updates: [maturin](https://github.com/pyo3/maturin), [ruff](https://github.com/astral-sh/ruff), [hypothesis](https://github.com/HypothesisWorks/hypothesis) and [pytest-benchmark](https://github.com/ionelmc/pytest-benchmark).\n\n\nUpdates `maturin` from 1.14.1 to 1.15.0\n- [Release notes](https://github.com/pyo3/maturin/releases)\n- [Changelog](https://github.com/PyO3/maturin/blob/main/Changelog.md)\n- [Commits](https://github.com/pyo3/maturin/compare/v1.14.1...v1.15.0)\n\nUpdates `ruff` from 0.16.4 to 0.16.5\n- [Release notes](https://github.com/astral-sh/ruff/releases)\n- [Changelog](https://github.com/astral-sh/ruff/blob/main/CHANGELOG.md)\n- [Commits](https://github.com/astral-sh/ruff/compare/0.16.4...0.16.5)\n\nUpdates `hypothesis` from 6.165.10 to 6.167.0\n- [Release notes](https://github.com/HypothesisWorks/hypothesis/releases)\n- [Commits](https://github.com/HypothesisWorks/hypothesis/compare/v6.165.10...v6.167.0)\n\nUpdates `pytest-benchmark` from 5.2.3 to 5.3.0\n- [Release notes](https://github.com/ionelmc/pytest-benchmark/releases)\n- [Changelog](https://github.com/ionelmc/pytest-benchmark/blob/master/CHANGELOG.rst)\n- [Commits](https://github.com/ionelmc/pytest-benchmark/compare/v5.2.3...v5.3.0)\n\n---\nupdated-dependencies:\n- dependency-name: maturin\n  dependency-version: 1.15.0\n  dependency-type: direct:development\n  update-type: version-update:semver-minor\n  dependency-group: python-dependencies\n- dependency-name: ruff\n  dependency-version: 0.16.5\n  dependency-type: direct:development\n  update-type: version-update:semver-patch\n  dependency-group: python-dependencies\n- dependency-name: hypothesis\n  dependency-version: 6.167.0\n  dependency-type: direct:development\n  update-type: version-update:semver-minor\n  dependency-group: python-dependencies\n- dependency-name: pytest-benchmark\n  dependency-version: 5.3.0\n  dependency-type: direct:development\n  update-type: version-update:semver-minor\n  dependency-group: python-dependencies\n...\n\nSigned-off-by: dependabot[bot] <support@github.com>",
          "timestamp": "2026-09-02T05:35:51Z",
          "url": "https://github.com/ZelAnton/processkit-py/commit/e56827e7c1d0bcfb445cda9595a4cc2f42a7f5a5"
        },
        "date": 1791455595557,
        "tool": "pytest",
        "benches": [
          {
            "name": "benchmarks/test_aoutput_as_completed.py::test_aoutput_as_completed_throughput",
            "value": 10.897618619414038,
            "unit": "iter/sec",
            "range": "stddev: 0.005786938219074138",
            "extra": "mean: 91.7631672499996 msec\nrounds: 12"
          },
          {
            "name": "benchmarks/test_lifecycle_events.py::test_lifecycle_events_throughput",
            "value": 18.806377673507164,
            "unit": "iter/sec",
            "range": "stddev: 0.005426912170323782",
            "extra": "mean: 53.1734509090879 msec\nrounds: 22"
          },
          {
            "name": "benchmarks/test_output_all.py::test_output_all_concurrency[1]",
            "value": 65.61851155955958,
            "unit": "iter/sec",
            "range": "stddev: 0.00046087753157210746",
            "extra": "mean: 15.239601999998671 msec\nrounds: 65"
          },
          {
            "name": "benchmarks/test_output_all.py::test_output_all_concurrency[10]",
            "value": 17.704452091325813,
            "unit": "iter/sec",
            "range": "stddev: 0.001598656585105485",
            "extra": "mean: 56.482967947364145 msec\nrounds: 19"
          },
          {
            "name": "benchmarks/test_output_all.py::test_output_all_concurrency[50]",
            "value": 3.420825375706709,
            "unit": "iter/sec",
            "range": "stddev: 0.001541501353948997",
            "extra": "mean: 292.3271112000009 msec\nrounds: 5"
          },
          {
            "name": "benchmarks/test_output_all.py::test_aoutput_all_concurrency[1]",
            "value": 64.37623771054821,
            "unit": "iter/sec",
            "range": "stddev: 0.00045072640957334625",
            "extra": "mean: 15.533681923076212 msec\nrounds: 65"
          },
          {
            "name": "benchmarks/test_output_all.py::test_aoutput_all_concurrency[10]",
            "value": 17.794292339761608,
            "unit": "iter/sec",
            "range": "stddev: 0.0010614616305130442",
            "extra": "mean: 56.197795388889126 msec\nrounds: 18"
          },
          {
            "name": "benchmarks/test_output_all.py::test_aoutput_all_concurrency[50]",
            "value": 3.4029879456515975,
            "unit": "iter/sec",
            "range": "stddev: 0.0022349846304780432",
            "extra": "mean: 293.859401200001 msec\nrounds: 5"
          },
          {
            "name": "benchmarks/test_process_group.py::test_process_group_start_exit",
            "value": 64.43422211347344,
            "unit": "iter/sec",
            "range": "stddev: 0.0004123052593821784",
            "extra": "mean: 15.519703151516689 msec\nrounds: 66"
          },
          {
            "name": "benchmarks/test_pty.py::test_pty_output_relay",
            "value": 46.82627883571375,
            "unit": "iter/sec",
            "range": "stddev: 0.0008820174583445273",
            "extra": "mean: 21.35552994737036 msec\nrounds: 38"
          },
          {
            "name": "benchmarks/test_spawn_capture.py::test_spawn_capture_processkit",
            "value": 67.50693875781785,
            "unit": "iter/sec",
            "range": "stddev: 0.00037847393754817895",
            "extra": "mean: 14.813292061539256 msec\nrounds: 65"
          },
          {
            "name": "benchmarks/test_spawn_capture.py::test_spawn_capture_subprocess",
            "value": 69.76549689151463,
            "unit": "iter/sec",
            "range": "stddev: 0.00019193107019431111",
            "extra": "mean: 14.33373292753867 msec\nrounds: 69"
          },
          {
            "name": "benchmarks/test_spawn_capture.py::test_spawn_capture_asyncio_subprocess",
            "value": 68.8392883976202,
            "unit": "iter/sec",
            "range": "stddev: 0.00024618435414376584",
            "extra": "mean: 14.526588279412985 msec\nrounds: 68"
          },
          {
            "name": "benchmarks/test_streaming_throughput.py::test_stdout_lines_throughput",
            "value": 2.5739931592168164,
            "unit": "iter/sec",
            "range": "stddev: 0.03796586042880947",
            "extra": "mean: 388.50142099999516 msec\nrounds: 5"
          },
          {
            "name": "benchmarks/test_supervisor.py::test_live_supervisor_session_restarts",
            "value": 8.597092899722824,
            "unit": "iter/sec",
            "range": "stddev: 0.0027079019816145886",
            "extra": "mean: 116.31838944444122 msec\nrounds: 9"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "dependabot[bot]",
            "username": "dependabot[bot]",
            "email": "49699333+dependabot[bot]@users.noreply.github.com"
          },
          "committer": {
            "name": "Zhelezniakou Anton",
            "username": "ZelAnton",
            "email": "github@zelanton.net"
          },
          "id": "e56827e7c1d0bcfb445cda9595a4cc2f42a7f5a5",
          "message": "Update: Bump the python-dependencies group with 4 updates\n\nBumps the python-dependencies group with 4 updates: [maturin](https://github.com/pyo3/maturin), [ruff](https://github.com/astral-sh/ruff), [hypothesis](https://github.com/HypothesisWorks/hypothesis) and [pytest-benchmark](https://github.com/ionelmc/pytest-benchmark).\n\n\nUpdates `maturin` from 1.14.1 to 1.15.0\n- [Release notes](https://github.com/pyo3/maturin/releases)\n- [Changelog](https://github.com/PyO3/maturin/blob/main/Changelog.md)\n- [Commits](https://github.com/pyo3/maturin/compare/v1.14.1...v1.15.0)\n\nUpdates `ruff` from 0.16.4 to 0.16.5\n- [Release notes](https://github.com/astral-sh/ruff/releases)\n- [Changelog](https://github.com/astral-sh/ruff/blob/main/CHANGELOG.md)\n- [Commits](https://github.com/astral-sh/ruff/compare/0.16.4...0.16.5)\n\nUpdates `hypothesis` from 6.165.10 to 6.167.0\n- [Release notes](https://github.com/HypothesisWorks/hypothesis/releases)\n- [Commits](https://github.com/HypothesisWorks/hypothesis/compare/v6.165.10...v6.167.0)\n\nUpdates `pytest-benchmark` from 5.2.3 to 5.3.0\n- [Release notes](https://github.com/ionelmc/pytest-benchmark/releases)\n- [Changelog](https://github.com/ionelmc/pytest-benchmark/blob/master/CHANGELOG.rst)\n- [Commits](https://github.com/ionelmc/pytest-benchmark/compare/v5.2.3...v5.3.0)\n\n---\nupdated-dependencies:\n- dependency-name: maturin\n  dependency-version: 1.15.0\n  dependency-type: direct:development\n  update-type: version-update:semver-minor\n  dependency-group: python-dependencies\n- dependency-name: ruff\n  dependency-version: 0.16.5\n  dependency-type: direct:development\n  update-type: version-update:semver-patch\n  dependency-group: python-dependencies\n- dependency-name: hypothesis\n  dependency-version: 6.167.0\n  dependency-type: direct:development\n  update-type: version-update:semver-minor\n  dependency-group: python-dependencies\n- dependency-name: pytest-benchmark\n  dependency-version: 5.3.0\n  dependency-type: direct:development\n  update-type: version-update:semver-minor\n  dependency-group: python-dependencies\n...\n\nSigned-off-by: dependabot[bot] <support@github.com>",
          "timestamp": "2026-09-02T05:35:51Z",
          "url": "https://github.com/ZelAnton/processkit-py/commit/e56827e7c1d0bcfb445cda9595a4cc2f42a7f5a5"
        },
        "date": 1791541897632,
        "tool": "pytest",
        "benches": [
          {
            "name": "benchmarks/test_aoutput_as_completed.py::test_aoutput_as_completed_throughput",
            "value": 11.118754101499992,
            "unit": "iter/sec",
            "range": "stddev: 0.0061057641919637015",
            "extra": "mean: 89.93813433333268 msec\nrounds: 12"
          },
          {
            "name": "benchmarks/test_lifecycle_events.py::test_lifecycle_events_throughput",
            "value": 23.724459008591786,
            "unit": "iter/sec",
            "range": "stddev: 0.0016821884390112673",
            "extra": "mean: 42.15059233333207 msec\nrounds: 24"
          },
          {
            "name": "benchmarks/test_output_all.py::test_output_all_concurrency[1]",
            "value": 65.87449692393449,
            "unit": "iter/sec",
            "range": "stddev: 0.00015383805144130694",
            "extra": "mean: 15.180381584616935 msec\nrounds: 65"
          },
          {
            "name": "benchmarks/test_output_all.py::test_output_all_concurrency[10]",
            "value": 18.3808511566388,
            "unit": "iter/sec",
            "range": "stddev: 0.0011449432056367431",
            "extra": "mean: 54.404444684207114 msec\nrounds: 19"
          },
          {
            "name": "benchmarks/test_output_all.py::test_output_all_concurrency[50]",
            "value": 3.4779200624322084,
            "unit": "iter/sec",
            "range": "stddev: 0.001909359889311033",
            "extra": "mean: 287.5281725999969 msec\nrounds: 5"
          },
          {
            "name": "benchmarks/test_output_all.py::test_aoutput_all_concurrency[1]",
            "value": 64.98991503004521,
            "unit": "iter/sec",
            "range": "stddev: 0.0001956020259382169",
            "extra": "mean: 15.387002730157354 msec\nrounds: 63"
          },
          {
            "name": "benchmarks/test_output_all.py::test_aoutput_all_concurrency[10]",
            "value": 17.971994223428307,
            "unit": "iter/sec",
            "range": "stddev: 0.0012212357873988033",
            "extra": "mean: 55.64212783333744 msec\nrounds: 18"
          },
          {
            "name": "benchmarks/test_output_all.py::test_aoutput_all_concurrency[50]",
            "value": 3.48477062472403,
            "unit": "iter/sec",
            "range": "stddev: 0.0022544960574710404",
            "extra": "mean: 286.9629331999988 msec\nrounds: 5"
          },
          {
            "name": "benchmarks/test_process_group.py::test_process_group_start_exit",
            "value": 66.26237713666909,
            "unit": "iter/sec",
            "range": "stddev: 0.00017278573809431457",
            "extra": "mean: 15.091520153849231 msec\nrounds: 65"
          },
          {
            "name": "benchmarks/test_pty.py::test_pty_output_relay",
            "value": 45.37323240557131,
            "unit": "iter/sec",
            "range": "stddev: 0.00044162127943431564",
            "extra": "mean: 22.039426044444905 msec\nrounds: 45"
          },
          {
            "name": "benchmarks/test_spawn_capture.py::test_spawn_capture_processkit",
            "value": 64.1644812202625,
            "unit": "iter/sec",
            "range": "stddev: 0.00019106496212123437",
            "extra": "mean: 15.584946390624133 msec\nrounds: 64"
          },
          {
            "name": "benchmarks/test_spawn_capture.py::test_spawn_capture_subprocess",
            "value": 66.38038142680378,
            "unit": "iter/sec",
            "range": "stddev: 0.0001591935956099346",
            "extra": "mean: 15.064691984373102 msec\nrounds: 64"
          },
          {
            "name": "benchmarks/test_spawn_capture.py::test_spawn_capture_asyncio_subprocess",
            "value": 65.55316974088727,
            "unit": "iter/sec",
            "range": "stddev: 0.00017168353553281837",
            "extra": "mean: 15.254792467743528 msec\nrounds: 62"
          },
          {
            "name": "benchmarks/test_streaming_throughput.py::test_stdout_lines_throughput",
            "value": 3.371440584661212,
            "unit": "iter/sec",
            "range": "stddev: 0.0034377837014941902",
            "extra": "mean: 296.60911260000375 msec\nrounds: 5"
          },
          {
            "name": "benchmarks/test_supervisor.py::test_live_supervisor_session_restarts",
            "value": 8.402310671284395,
            "unit": "iter/sec",
            "range": "stddev: 0.0003546448119004657",
            "extra": "mean: 119.0148804444454 msec\nrounds: 9"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "dependabot[bot]",
            "username": "dependabot[bot]",
            "email": "49699333+dependabot[bot]@users.noreply.github.com"
          },
          "committer": {
            "name": "Zhelezniakou Anton",
            "username": "ZelAnton",
            "email": "github@zelanton.net"
          },
          "id": "e56827e7c1d0bcfb445cda9595a4cc2f42a7f5a5",
          "message": "Update: Bump the python-dependencies group with 4 updates\n\nBumps the python-dependencies group with 4 updates: [maturin](https://github.com/pyo3/maturin), [ruff](https://github.com/astral-sh/ruff), [hypothesis](https://github.com/HypothesisWorks/hypothesis) and [pytest-benchmark](https://github.com/ionelmc/pytest-benchmark).\n\n\nUpdates `maturin` from 1.14.1 to 1.15.0\n- [Release notes](https://github.com/pyo3/maturin/releases)\n- [Changelog](https://github.com/PyO3/maturin/blob/main/Changelog.md)\n- [Commits](https://github.com/pyo3/maturin/compare/v1.14.1...v1.15.0)\n\nUpdates `ruff` from 0.16.4 to 0.16.5\n- [Release notes](https://github.com/astral-sh/ruff/releases)\n- [Changelog](https://github.com/astral-sh/ruff/blob/main/CHANGELOG.md)\n- [Commits](https://github.com/astral-sh/ruff/compare/0.16.4...0.16.5)\n\nUpdates `hypothesis` from 6.165.10 to 6.167.0\n- [Release notes](https://github.com/HypothesisWorks/hypothesis/releases)\n- [Commits](https://github.com/HypothesisWorks/hypothesis/compare/v6.165.10...v6.167.0)\n\nUpdates `pytest-benchmark` from 5.2.3 to 5.3.0\n- [Release notes](https://github.com/ionelmc/pytest-benchmark/releases)\n- [Changelog](https://github.com/ionelmc/pytest-benchmark/blob/master/CHANGELOG.rst)\n- [Commits](https://github.com/ionelmc/pytest-benchmark/compare/v5.2.3...v5.3.0)\n\n---\nupdated-dependencies:\n- dependency-name: maturin\n  dependency-version: 1.15.0\n  dependency-type: direct:development\n  update-type: version-update:semver-minor\n  dependency-group: python-dependencies\n- dependency-name: ruff\n  dependency-version: 0.16.5\n  dependency-type: direct:development\n  update-type: version-update:semver-patch\n  dependency-group: python-dependencies\n- dependency-name: hypothesis\n  dependency-version: 6.167.0\n  dependency-type: direct:development\n  update-type: version-update:semver-minor\n  dependency-group: python-dependencies\n- dependency-name: pytest-benchmark\n  dependency-version: 5.3.0\n  dependency-type: direct:development\n  update-type: version-update:semver-minor\n  dependency-group: python-dependencies\n...\n\nSigned-off-by: dependabot[bot] <support@github.com>",
          "timestamp": "2026-09-02T05:35:51Z",
          "url": "https://github.com/ZelAnton/processkit-py/commit/e56827e7c1d0bcfb445cda9595a4cc2f42a7f5a5"
        },
        "date": 1791625735292,
        "tool": "pytest",
        "benches": [
          {
            "name": "benchmarks/test_aoutput_as_completed.py::test_aoutput_as_completed_throughput",
            "value": 15.699940799146114,
            "unit": "iter/sec",
            "range": "stddev: 0.0023324396037515717",
            "extra": "mean: 63.694507692308484 msec\nrounds: 13"
          },
          {
            "name": "benchmarks/test_lifecycle_events.py::test_lifecycle_events_throughput",
            "value": 20.23533148206738,
            "unit": "iter/sec",
            "range": "stddev: 0.005565663232466374",
            "extra": "mean: 49.41851340000056 msec\nrounds: 20"
          },
          {
            "name": "benchmarks/test_output_all.py::test_output_all_concurrency[1]",
            "value": 93.34620442206489,
            "unit": "iter/sec",
            "range": "stddev: 0.00008948074956781568",
            "extra": "mean: 10.712808369566906 msec\nrounds: 92"
          },
          {
            "name": "benchmarks/test_output_all.py::test_output_all_concurrency[10]",
            "value": 24.373111887533085,
            "unit": "iter/sec",
            "range": "stddev: 0.0011321707906287836",
            "extra": "mean: 41.02881915999831 msec\nrounds: 25"
          },
          {
            "name": "benchmarks/test_output_all.py::test_output_all_concurrency[50]",
            "value": 4.779303899682421,
            "unit": "iter/sec",
            "range": "stddev: 0.001575626644864737",
            "extra": "mean: 209.23549140000262 msec\nrounds: 5"
          },
          {
            "name": "benchmarks/test_output_all.py::test_aoutput_all_concurrency[1]",
            "value": 90.44815764650895,
            "unit": "iter/sec",
            "range": "stddev: 0.00022549711203114357",
            "extra": "mean: 11.056057149424948 msec\nrounds: 87"
          },
          {
            "name": "benchmarks/test_output_all.py::test_aoutput_all_concurrency[10]",
            "value": 23.90204116520065,
            "unit": "iter/sec",
            "range": "stddev: 0.0010727783405211457",
            "extra": "mean: 41.837431083330046 msec\nrounds: 24"
          },
          {
            "name": "benchmarks/test_output_all.py::test_aoutput_all_concurrency[50]",
            "value": 4.780302612410305,
            "unit": "iter/sec",
            "range": "stddev: 0.0011120264218890332",
            "extra": "mean: 209.1917774000052 msec\nrounds: 5"
          },
          {
            "name": "benchmarks/test_process_group.py::test_process_group_start_exit",
            "value": 93.86408162260594,
            "unit": "iter/sec",
            "range": "stddev: 0.00006578972487170783",
            "extra": "mean: 10.653702488888603 msec\nrounds: 90"
          },
          {
            "name": "benchmarks/test_pty.py::test_pty_output_relay",
            "value": 59.40398697148434,
            "unit": "iter/sec",
            "range": "stddev: 0.00039446319016651156",
            "extra": "mean: 16.833886932202535 msec\nrounds: 59"
          },
          {
            "name": "benchmarks/test_spawn_capture.py::test_spawn_capture_processkit",
            "value": 92.6670918816355,
            "unit": "iter/sec",
            "range": "stddev: 0.00028894095538951577",
            "extra": "mean: 10.791317388888267 msec\nrounds: 90"
          },
          {
            "name": "benchmarks/test_spawn_capture.py::test_spawn_capture_subprocess",
            "value": 94.50105460864837,
            "unit": "iter/sec",
            "range": "stddev: 0.00008177350532963879",
            "extra": "mean: 10.581892489361529 msec\nrounds: 94"
          },
          {
            "name": "benchmarks/test_spawn_capture.py::test_spawn_capture_asyncio_subprocess",
            "value": 92.04345980059566,
            "unit": "iter/sec",
            "range": "stddev: 0.00010252279546460943",
            "extra": "mean: 10.86443297727416 msec\nrounds: 88"
          },
          {
            "name": "benchmarks/test_streaming_throughput.py::test_stdout_lines_throughput",
            "value": 2.703127014741935,
            "unit": "iter/sec",
            "range": "stddev: 0.06457868665856968",
            "extra": "mean: 369.9419207999995 msec\nrounds: 5"
          },
          {
            "name": "benchmarks/test_supervisor.py::test_live_supervisor_session_restarts",
            "value": 11.240579912795729,
            "unit": "iter/sec",
            "range": "stddev: 0.0012256753005129993",
            "extra": "mean: 88.9633815833335 msec\nrounds: 12"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "dependabot[bot]",
            "username": "dependabot[bot]",
            "email": "49699333+dependabot[bot]@users.noreply.github.com"
          },
          "committer": {
            "name": "Zhelezniakou Anton",
            "username": "ZelAnton",
            "email": "github@zelanton.net"
          },
          "id": "e56827e7c1d0bcfb445cda9595a4cc2f42a7f5a5",
          "message": "Update: Bump the python-dependencies group with 4 updates\n\nBumps the python-dependencies group with 4 updates: [maturin](https://github.com/pyo3/maturin), [ruff](https://github.com/astral-sh/ruff), [hypothesis](https://github.com/HypothesisWorks/hypothesis) and [pytest-benchmark](https://github.com/ionelmc/pytest-benchmark).\n\n\nUpdates `maturin` from 1.14.1 to 1.15.0\n- [Release notes](https://github.com/pyo3/maturin/releases)\n- [Changelog](https://github.com/PyO3/maturin/blob/main/Changelog.md)\n- [Commits](https://github.com/pyo3/maturin/compare/v1.14.1...v1.15.0)\n\nUpdates `ruff` from 0.16.4 to 0.16.5\n- [Release notes](https://github.com/astral-sh/ruff/releases)\n- [Changelog](https://github.com/astral-sh/ruff/blob/main/CHANGELOG.md)\n- [Commits](https://github.com/astral-sh/ruff/compare/0.16.4...0.16.5)\n\nUpdates `hypothesis` from 6.165.10 to 6.167.0\n- [Release notes](https://github.com/HypothesisWorks/hypothesis/releases)\n- [Commits](https://github.com/HypothesisWorks/hypothesis/compare/v6.165.10...v6.167.0)\n\nUpdates `pytest-benchmark` from 5.2.3 to 5.3.0\n- [Release notes](https://github.com/ionelmc/pytest-benchmark/releases)\n- [Changelog](https://github.com/ionelmc/pytest-benchmark/blob/master/CHANGELOG.rst)\n- [Commits](https://github.com/ionelmc/pytest-benchmark/compare/v5.2.3...v5.3.0)\n\n---\nupdated-dependencies:\n- dependency-name: maturin\n  dependency-version: 1.15.0\n  dependency-type: direct:development\n  update-type: version-update:semver-minor\n  dependency-group: python-dependencies\n- dependency-name: ruff\n  dependency-version: 0.16.5\n  dependency-type: direct:development\n  update-type: version-update:semver-patch\n  dependency-group: python-dependencies\n- dependency-name: hypothesis\n  dependency-version: 6.167.0\n  dependency-type: direct:development\n  update-type: version-update:semver-minor\n  dependency-group: python-dependencies\n- dependency-name: pytest-benchmark\n  dependency-version: 5.3.0\n  dependency-type: direct:development\n  update-type: version-update:semver-minor\n  dependency-group: python-dependencies\n...\n\nSigned-off-by: dependabot[bot] <support@github.com>",
          "timestamp": "2026-09-02T05:35:51Z",
          "url": "https://github.com/ZelAnton/processkit-py/commit/e56827e7c1d0bcfb445cda9595a4cc2f42a7f5a5"
        },
        "date": 1791712742528,
        "tool": "pytest",
        "benches": [
          {
            "name": "benchmarks/test_aoutput_as_completed.py::test_aoutput_as_completed_throughput",
            "value": 15.628196594122358,
            "unit": "iter/sec",
            "range": "stddev: 0.0019843164754214226",
            "extra": "mean: 63.98690942857042 msec\nrounds: 14"
          },
          {
            "name": "benchmarks/test_lifecycle_events.py::test_lifecycle_events_throughput",
            "value": 20.16194970892537,
            "unit": "iter/sec",
            "range": "stddev: 0.0048153826869324675",
            "extra": "mean: 49.598377857143255 msec\nrounds: 21"
          },
          {
            "name": "benchmarks/test_output_all.py::test_output_all_concurrency[1]",
            "value": 92.84793694094459,
            "unit": "iter/sec",
            "range": "stddev: 0.00015979483210243513",
            "extra": "mean: 10.770298543478077 msec\nrounds: 92"
          },
          {
            "name": "benchmarks/test_output_all.py::test_output_all_concurrency[10]",
            "value": 24.052517945585556,
            "unit": "iter/sec",
            "range": "stddev: 0.001141398432923961",
            "extra": "mean: 41.575688760000844 msec\nrounds: 25"
          },
          {
            "name": "benchmarks/test_output_all.py::test_output_all_concurrency[50]",
            "value": 4.788010454103696,
            "unit": "iter/sec",
            "range": "stddev: 0.0007167257338185814",
            "extra": "mean: 208.85501600000111 msec\nrounds: 5"
          },
          {
            "name": "benchmarks/test_output_all.py::test_aoutput_all_concurrency[1]",
            "value": 91.03742394052185,
            "unit": "iter/sec",
            "range": "stddev: 0.00016034470364049492",
            "extra": "mean: 10.98449359302321 msec\nrounds: 86"
          },
          {
            "name": "benchmarks/test_output_all.py::test_aoutput_all_concurrency[10]",
            "value": 23.643363788122866,
            "unit": "iter/sec",
            "range": "stddev: 0.001226572114169028",
            "extra": "mean: 42.29516616000069 msec\nrounds: 25"
          },
          {
            "name": "benchmarks/test_output_all.py::test_aoutput_all_concurrency[50]",
            "value": 4.796009220009304,
            "unit": "iter/sec",
            "range": "stddev: 0.002505904267158355",
            "extra": "mean: 208.50668839999855 msec\nrounds: 5"
          },
          {
            "name": "benchmarks/test_process_group.py::test_process_group_start_exit",
            "value": 92.94337456194825,
            "unit": "iter/sec",
            "range": "stddev: 0.00008984826396979794",
            "extra": "mean: 10.75923921111218 msec\nrounds: 90"
          },
          {
            "name": "benchmarks/test_pty.py::test_pty_output_relay",
            "value": 59.40879083678001,
            "unit": "iter/sec",
            "range": "stddev: 0.00038757749394446005",
            "extra": "mean: 16.83252572413744 msec\nrounds: 58"
          },
          {
            "name": "benchmarks/test_spawn_capture.py::test_spawn_capture_processkit",
            "value": 92.52590559114883,
            "unit": "iter/sec",
            "range": "stddev: 0.00019579365426408756",
            "extra": "mean: 10.80778397802206 msec\nrounds: 91"
          },
          {
            "name": "benchmarks/test_spawn_capture.py::test_spawn_capture_subprocess",
            "value": 93.6541565529954,
            "unit": "iter/sec",
            "range": "stddev: 0.00013079008951939378",
            "extra": "mean: 10.6775826808513 msec\nrounds: 94"
          },
          {
            "name": "benchmarks/test_spawn_capture.py::test_spawn_capture_asyncio_subprocess",
            "value": 91.70066890577702,
            "unit": "iter/sec",
            "range": "stddev: 0.00012337324648167852",
            "extra": "mean: 10.905045862070056 msec\nrounds: 87"
          },
          {
            "name": "benchmarks/test_streaming_throughput.py::test_stdout_lines_throughput",
            "value": 2.567436456706336,
            "unit": "iter/sec",
            "range": "stddev: 0.01820623914755568",
            "extra": "mean: 389.49357340000574 msec\nrounds: 5"
          },
          {
            "name": "benchmarks/test_supervisor.py::test_live_supervisor_session_restarts",
            "value": 11.328391335200187,
            "unit": "iter/sec",
            "range": "stddev: 0.0004258284807769417",
            "extra": "mean: 88.27378666666874 msec\nrounds: 12"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "dependabot[bot]",
            "username": "dependabot[bot]",
            "email": "49699333+dependabot[bot]@users.noreply.github.com"
          },
          "committer": {
            "name": "Zhelezniakou Anton",
            "username": "ZelAnton",
            "email": "github@zelanton.net"
          },
          "id": "e56827e7c1d0bcfb445cda9595a4cc2f42a7f5a5",
          "message": "Update: Bump the python-dependencies group with 4 updates\n\nBumps the python-dependencies group with 4 updates: [maturin](https://github.com/pyo3/maturin), [ruff](https://github.com/astral-sh/ruff), [hypothesis](https://github.com/HypothesisWorks/hypothesis) and [pytest-benchmark](https://github.com/ionelmc/pytest-benchmark).\n\n\nUpdates `maturin` from 1.14.1 to 1.15.0\n- [Release notes](https://github.com/pyo3/maturin/releases)\n- [Changelog](https://github.com/PyO3/maturin/blob/main/Changelog.md)\n- [Commits](https://github.com/pyo3/maturin/compare/v1.14.1...v1.15.0)\n\nUpdates `ruff` from 0.16.4 to 0.16.5\n- [Release notes](https://github.com/astral-sh/ruff/releases)\n- [Changelog](https://github.com/astral-sh/ruff/blob/main/CHANGELOG.md)\n- [Commits](https://github.com/astral-sh/ruff/compare/0.16.4...0.16.5)\n\nUpdates `hypothesis` from 6.165.10 to 6.167.0\n- [Release notes](https://github.com/HypothesisWorks/hypothesis/releases)\n- [Commits](https://github.com/HypothesisWorks/hypothesis/compare/v6.165.10...v6.167.0)\n\nUpdates `pytest-benchmark` from 5.2.3 to 5.3.0\n- [Release notes](https://github.com/ionelmc/pytest-benchmark/releases)\n- [Changelog](https://github.com/ionelmc/pytest-benchmark/blob/master/CHANGELOG.rst)\n- [Commits](https://github.com/ionelmc/pytest-benchmark/compare/v5.2.3...v5.3.0)\n\n---\nupdated-dependencies:\n- dependency-name: maturin\n  dependency-version: 1.15.0\n  dependency-type: direct:development\n  update-type: version-update:semver-minor\n  dependency-group: python-dependencies\n- dependency-name: ruff\n  dependency-version: 0.16.5\n  dependency-type: direct:development\n  update-type: version-update:semver-patch\n  dependency-group: python-dependencies\n- dependency-name: hypothesis\n  dependency-version: 6.167.0\n  dependency-type: direct:development\n  update-type: version-update:semver-minor\n  dependency-group: python-dependencies\n- dependency-name: pytest-benchmark\n  dependency-version: 5.3.0\n  dependency-type: direct:development\n  update-type: version-update:semver-minor\n  dependency-group: python-dependencies\n...\n\nSigned-off-by: dependabot[bot] <support@github.com>",
          "timestamp": "2026-09-02T05:35:51Z",
          "url": "https://github.com/ZelAnton/processkit-py/commit/e56827e7c1d0bcfb445cda9595a4cc2f42a7f5a5"
        },
        "date": 1791801961418,
        "tool": "pytest",
        "benches": [
          {
            "name": "benchmarks/test_aoutput_as_completed.py::test_aoutput_as_completed_throughput",
            "value": 18.977667384664503,
            "unit": "iter/sec",
            "range": "stddev: 0.004037607768972029",
            "extra": "mean: 52.69351494736814 msec\nrounds: 19"
          },
          {
            "name": "benchmarks/test_lifecycle_events.py::test_lifecycle_events_throughput",
            "value": 33.39962588916834,
            "unit": "iter/sec",
            "range": "stddev: 0.001079775953021953",
            "extra": "mean: 29.940455121214537 msec\nrounds: 33"
          },
          {
            "name": "benchmarks/test_output_all.py::test_output_all_concurrency[1]",
            "value": 113.0374681033479,
            "unit": "iter/sec",
            "range": "stddev: 0.00008911209354855438",
            "extra": "mean: 8.846624192659021 msec\nrounds: 109"
          },
          {
            "name": "benchmarks/test_output_all.py::test_output_all_concurrency[10]",
            "value": 31.06220296223959,
            "unit": "iter/sec",
            "range": "stddev: 0.0008607724444023872",
            "extra": "mean: 32.193466806447645 msec\nrounds: 31"
          },
          {
            "name": "benchmarks/test_output_all.py::test_output_all_concurrency[50]",
            "value": 6.086282791403813,
            "unit": "iter/sec",
            "range": "stddev: 0.002237880695365144",
            "extra": "mean: 164.3039001428568 msec\nrounds: 7"
          },
          {
            "name": "benchmarks/test_output_all.py::test_aoutput_all_concurrency[1]",
            "value": 110.75418228169434,
            "unit": "iter/sec",
            "range": "stddev: 0.00011991284874831944",
            "extra": "mean: 9.029004407766568 msec\nrounds: 103"
          },
          {
            "name": "benchmarks/test_output_all.py::test_aoutput_all_concurrency[10]",
            "value": 30.242516859670914,
            "unit": "iter/sec",
            "range": "stddev: 0.0008960752321286246",
            "extra": "mean: 33.06603100000327 msec\nrounds: 32"
          },
          {
            "name": "benchmarks/test_output_all.py::test_aoutput_all_concurrency[50]",
            "value": 6.069622387443474,
            "unit": "iter/sec",
            "range": "stddev: 0.001993662490764499",
            "extra": "mean: 164.75489514285917 msec\nrounds: 7"
          },
          {
            "name": "benchmarks/test_process_group.py::test_process_group_start_exit",
            "value": 113.02537159635267,
            "unit": "iter/sec",
            "range": "stddev: 0.00008809386062921981",
            "extra": "mean: 8.847570999998997 msec\nrounds: 108"
          },
          {
            "name": "benchmarks/test_pty.py::test_pty_output_relay",
            "value": 73.06243295208674,
            "unit": "iter/sec",
            "range": "stddev: 0.0003076079024323145",
            "extra": "mean: 13.686924450706224 msec\nrounds: 71"
          },
          {
            "name": "benchmarks/test_spawn_capture.py::test_spawn_capture_processkit",
            "value": 112.68134150900221,
            "unit": "iter/sec",
            "range": "stddev: 0.0001288613149555003",
            "extra": "mean: 8.874583729730526 msec\nrounds: 111"
          },
          {
            "name": "benchmarks/test_spawn_capture.py::test_spawn_capture_subprocess",
            "value": 114.1909768317175,
            "unit": "iter/sec",
            "range": "stddev: 0.000042701569229738435",
            "extra": "mean: 8.757259353982876 msec\nrounds: 113"
          },
          {
            "name": "benchmarks/test_spawn_capture.py::test_spawn_capture_asyncio_subprocess",
            "value": 111.66328271260936,
            "unit": "iter/sec",
            "range": "stddev: 0.00008607784828659456",
            "extra": "mean: 8.955495268518352 msec\nrounds: 108"
          },
          {
            "name": "benchmarks/test_streaming_throughput.py::test_stdout_lines_throughput",
            "value": 4.371255304584846,
            "unit": "iter/sec",
            "range": "stddev: 0.003266850628228631",
            "extra": "mean: 228.7672374000067 msec\nrounds: 5"
          },
          {
            "name": "benchmarks/test_supervisor.py::test_live_supervisor_session_restarts",
            "value": 13.38941535862841,
            "unit": "iter/sec",
            "range": "stddev: 0.0001249245872583635",
            "extra": "mean: 74.68585992857258 msec\nrounds: 14"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "dependabot[bot]",
            "username": "dependabot[bot]",
            "email": "49699333+dependabot[bot]@users.noreply.github.com"
          },
          "committer": {
            "name": "Zhelezniakou Anton",
            "username": "ZelAnton",
            "email": "github@zelanton.net"
          },
          "id": "e56827e7c1d0bcfb445cda9595a4cc2f42a7f5a5",
          "message": "Update: Bump the python-dependencies group with 4 updates\n\nBumps the python-dependencies group with 4 updates: [maturin](https://github.com/pyo3/maturin), [ruff](https://github.com/astral-sh/ruff), [hypothesis](https://github.com/HypothesisWorks/hypothesis) and [pytest-benchmark](https://github.com/ionelmc/pytest-benchmark).\n\n\nUpdates `maturin` from 1.14.1 to 1.15.0\n- [Release notes](https://github.com/pyo3/maturin/releases)\n- [Changelog](https://github.com/PyO3/maturin/blob/main/Changelog.md)\n- [Commits](https://github.com/pyo3/maturin/compare/v1.14.1...v1.15.0)\n\nUpdates `ruff` from 0.16.4 to 0.16.5\n- [Release notes](https://github.com/astral-sh/ruff/releases)\n- [Changelog](https://github.com/astral-sh/ruff/blob/main/CHANGELOG.md)\n- [Commits](https://github.com/astral-sh/ruff/compare/0.16.4...0.16.5)\n\nUpdates `hypothesis` from 6.165.10 to 6.167.0\n- [Release notes](https://github.com/HypothesisWorks/hypothesis/releases)\n- [Commits](https://github.com/HypothesisWorks/hypothesis/compare/v6.165.10...v6.167.0)\n\nUpdates `pytest-benchmark` from 5.2.3 to 5.3.0\n- [Release notes](https://github.com/ionelmc/pytest-benchmark/releases)\n- [Changelog](https://github.com/ionelmc/pytest-benchmark/blob/master/CHANGELOG.rst)\n- [Commits](https://github.com/ionelmc/pytest-benchmark/compare/v5.2.3...v5.3.0)\n\n---\nupdated-dependencies:\n- dependency-name: maturin\n  dependency-version: 1.15.0\n  dependency-type: direct:development\n  update-type: version-update:semver-minor\n  dependency-group: python-dependencies\n- dependency-name: ruff\n  dependency-version: 0.16.5\n  dependency-type: direct:development\n  update-type: version-update:semver-patch\n  dependency-group: python-dependencies\n- dependency-name: hypothesis\n  dependency-version: 6.167.0\n  dependency-type: direct:development\n  update-type: version-update:semver-minor\n  dependency-group: python-dependencies\n- dependency-name: pytest-benchmark\n  dependency-version: 5.3.0\n  dependency-type: direct:development\n  update-type: version-update:semver-minor\n  dependency-group: python-dependencies\n...\n\nSigned-off-by: dependabot[bot] <support@github.com>",
          "timestamp": "2026-09-02T05:35:51Z",
          "url": "https://github.com/ZelAnton/processkit-py/commit/e56827e7c1d0bcfb445cda9595a4cc2f42a7f5a5"
        },
        "date": 1791887577584,
        "tool": "pytest",
        "benches": [
          {
            "name": "benchmarks/test_aoutput_as_completed.py::test_aoutput_as_completed_throughput",
            "value": 19.00501730429715,
            "unit": "iter/sec",
            "range": "stddev: 0.0024168445407859837",
            "extra": "mean: 52.617684266664355 msec\nrounds: 15"
          },
          {
            "name": "benchmarks/test_lifecycle_events.py::test_lifecycle_events_throughput",
            "value": 32.47069078849895,
            "unit": "iter/sec",
            "range": "stddev: 0.0011770989214328603",
            "extra": "mean: 30.797004181820423 msec\nrounds: 33"
          },
          {
            "name": "benchmarks/test_output_all.py::test_output_all_concurrency[1]",
            "value": 111.15844688359564,
            "unit": "iter/sec",
            "range": "stddev: 0.0002761471814818275",
            "extra": "mean: 8.996167435185498 msec\nrounds: 108"
          },
          {
            "name": "benchmarks/test_output_all.py::test_output_all_concurrency[10]",
            "value": 30.50482166640787,
            "unit": "iter/sec",
            "range": "stddev: 0.00137329314885956",
            "extra": "mean: 32.78170287096636 msec\nrounds: 31"
          },
          {
            "name": "benchmarks/test_output_all.py::test_output_all_concurrency[50]",
            "value": 5.907041868590126,
            "unit": "iter/sec",
            "range": "stddev: 0.004068141156940073",
            "extra": "mean: 169.28947216666282 msec\nrounds: 6"
          },
          {
            "name": "benchmarks/test_output_all.py::test_aoutput_all_concurrency[1]",
            "value": 108.03255825502453,
            "unit": "iter/sec",
            "range": "stddev: 0.0003476740089669199",
            "extra": "mean: 9.25646875490418 msec\nrounds: 102"
          },
          {
            "name": "benchmarks/test_output_all.py::test_aoutput_all_concurrency[10]",
            "value": 28.790204789237016,
            "unit": "iter/sec",
            "range": "stddev: 0.0014059373304117699",
            "extra": "mean: 34.7340356666668 msec\nrounds: 30"
          },
          {
            "name": "benchmarks/test_output_all.py::test_aoutput_all_concurrency[50]",
            "value": 5.828724113498322,
            "unit": "iter/sec",
            "range": "stddev: 0.003930397429688099",
            "extra": "mean: 171.56413316666885 msec\nrounds: 6"
          },
          {
            "name": "benchmarks/test_process_group.py::test_process_group_start_exit",
            "value": 110.89449146232897,
            "unit": "iter/sec",
            "range": "stddev: 0.0002667687391741506",
            "extra": "mean: 9.017580466020727 msec\nrounds: 103"
          },
          {
            "name": "benchmarks/test_pty.py::test_pty_output_relay",
            "value": 63.45609403007178,
            "unit": "iter/sec",
            "range": "stddev: 0.000938839050748971",
            "extra": "mean: 15.758927732395584 msec\nrounds: 71"
          },
          {
            "name": "benchmarks/test_spawn_capture.py::test_spawn_capture_processkit",
            "value": 106.19531276974497,
            "unit": "iter/sec",
            "range": "stddev: 0.0007950884730142752",
            "extra": "mean: 9.41661146728973 msec\nrounds: 107"
          },
          {
            "name": "benchmarks/test_spawn_capture.py::test_spawn_capture_subprocess",
            "value": 113.38308537908996,
            "unit": "iter/sec",
            "range": "stddev: 0.00014398127850314945",
            "extra": "mean: 8.819657682242077 msec\nrounds: 107"
          },
          {
            "name": "benchmarks/test_spawn_capture.py::test_spawn_capture_asyncio_subprocess",
            "value": 111.79091076116796,
            "unit": "iter/sec",
            "range": "stddev: 0.00016446821076107843",
            "extra": "mean: 8.94527107070822 msec\nrounds: 99"
          },
          {
            "name": "benchmarks/test_streaming_throughput.py::test_stdout_lines_throughput",
            "value": 4.484009309843495,
            "unit": "iter/sec",
            "range": "stddev: 0.003050732909532619",
            "extra": "mean: 223.01470200000608 msec\nrounds: 5"
          },
          {
            "name": "benchmarks/test_supervisor.py::test_live_supervisor_session_restarts",
            "value": 13.003280441583305,
            "unit": "iter/sec",
            "range": "stddev: 0.002102722252469561",
            "extra": "mean: 76.90367092307653 msec\nrounds: 13"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "dependabot[bot]",
            "username": "dependabot[bot]",
            "email": "49699333+dependabot[bot]@users.noreply.github.com"
          },
          "committer": {
            "name": "Zhelezniakou Anton",
            "username": "ZelAnton",
            "email": "github@zelanton.net"
          },
          "id": "e56827e7c1d0bcfb445cda9595a4cc2f42a7f5a5",
          "message": "Update: Bump the python-dependencies group with 4 updates\n\nBumps the python-dependencies group with 4 updates: [maturin](https://github.com/pyo3/maturin), [ruff](https://github.com/astral-sh/ruff), [hypothesis](https://github.com/HypothesisWorks/hypothesis) and [pytest-benchmark](https://github.com/ionelmc/pytest-benchmark).\n\n\nUpdates `maturin` from 1.14.1 to 1.15.0\n- [Release notes](https://github.com/pyo3/maturin/releases)\n- [Changelog](https://github.com/PyO3/maturin/blob/main/Changelog.md)\n- [Commits](https://github.com/pyo3/maturin/compare/v1.14.1...v1.15.0)\n\nUpdates `ruff` from 0.16.4 to 0.16.5\n- [Release notes](https://github.com/astral-sh/ruff/releases)\n- [Changelog](https://github.com/astral-sh/ruff/blob/main/CHANGELOG.md)\n- [Commits](https://github.com/astral-sh/ruff/compare/0.16.4...0.16.5)\n\nUpdates `hypothesis` from 6.165.10 to 6.167.0\n- [Release notes](https://github.com/HypothesisWorks/hypothesis/releases)\n- [Commits](https://github.com/HypothesisWorks/hypothesis/compare/v6.165.10...v6.167.0)\n\nUpdates `pytest-benchmark` from 5.2.3 to 5.3.0\n- [Release notes](https://github.com/ionelmc/pytest-benchmark/releases)\n- [Changelog](https://github.com/ionelmc/pytest-benchmark/blob/master/CHANGELOG.rst)\n- [Commits](https://github.com/ionelmc/pytest-benchmark/compare/v5.2.3...v5.3.0)\n\n---\nupdated-dependencies:\n- dependency-name: maturin\n  dependency-version: 1.15.0\n  dependency-type: direct:development\n  update-type: version-update:semver-minor\n  dependency-group: python-dependencies\n- dependency-name: ruff\n  dependency-version: 0.16.5\n  dependency-type: direct:development\n  update-type: version-update:semver-patch\n  dependency-group: python-dependencies\n- dependency-name: hypothesis\n  dependency-version: 6.167.0\n  dependency-type: direct:development\n  update-type: version-update:semver-minor\n  dependency-group: python-dependencies\n- dependency-name: pytest-benchmark\n  dependency-version: 5.3.0\n  dependency-type: direct:development\n  update-type: version-update:semver-minor\n  dependency-group: python-dependencies\n...\n\nSigned-off-by: dependabot[bot] <support@github.com>",
          "timestamp": "2026-09-02T05:35:51Z",
          "url": "https://github.com/ZelAnton/processkit-py/commit/e56827e7c1d0bcfb445cda9595a4cc2f42a7f5a5"
        },
        "date": 1791968628172,
        "tool": "pytest",
        "benches": [
          {
            "name": "benchmarks/test_aoutput_as_completed.py::test_aoutput_as_completed_throughput",
            "value": 22.078134074927274,
            "unit": "iter/sec",
            "range": "stddev: 0.003510867295133679",
            "extra": "mean: 45.293682727275225 msec\nrounds: 22"
          },
          {
            "name": "benchmarks/test_lifecycle_events.py::test_lifecycle_events_throughput",
            "value": 41.60674460157082,
            "unit": "iter/sec",
            "range": "stddev: 0.0008050448369586623",
            "extra": "mean: 24.034564818182055 msec\nrounds: 44"
          },
          {
            "name": "benchmarks/test_output_all.py::test_output_all_concurrency[1]",
            "value": 126.1911902740045,
            "unit": "iter/sec",
            "range": "stddev: 0.001276571856604775",
            "extra": "mean: 7.9244834590168765 msec\nrounds: 122"
          },
          {
            "name": "benchmarks/test_output_all.py::test_output_all_concurrency[10]",
            "value": 35.82602830874135,
            "unit": "iter/sec",
            "range": "stddev: 0.0008913578388612342",
            "extra": "mean: 27.912667052630155 msec\nrounds: 38"
          },
          {
            "name": "benchmarks/test_output_all.py::test_output_all_concurrency[50]",
            "value": 7.170278682901451,
            "unit": "iter/sec",
            "range": "stddev: 0.0018304777725909889",
            "extra": "mean: 139.4645932500005 msec\nrounds: 8"
          },
          {
            "name": "benchmarks/test_output_all.py::test_aoutput_all_concurrency[1]",
            "value": 128.80202638130777,
            "unit": "iter/sec",
            "range": "stddev: 0.0001636826954818843",
            "extra": "mean: 7.763853008333754 msec\nrounds: 120"
          },
          {
            "name": "benchmarks/test_output_all.py::test_aoutput_all_concurrency[10]",
            "value": 35.22527102900839,
            "unit": "iter/sec",
            "range": "stddev: 0.0012735728857013438",
            "extra": "mean: 28.38870988888884 msec\nrounds: 36"
          },
          {
            "name": "benchmarks/test_output_all.py::test_aoutput_all_concurrency[50]",
            "value": 6.551576133307756,
            "unit": "iter/sec",
            "range": "stddev: 0.021259243285998163",
            "extra": "mean: 152.6350270000023 msec\nrounds: 8"
          },
          {
            "name": "benchmarks/test_process_group.py::test_process_group_start_exit",
            "value": 116.15830385087678,
            "unit": "iter/sec",
            "range": "stddev: 0.002620121378944644",
            "extra": "mean: 8.608941133332948 msec\nrounds: 120"
          },
          {
            "name": "benchmarks/test_pty.py::test_pty_output_relay",
            "value": 85.8918706491627,
            "unit": "iter/sec",
            "range": "stddev: 0.0001766560780104919",
            "extra": "mean: 11.64254535897395 msec\nrounds: 78"
          },
          {
            "name": "benchmarks/test_spawn_capture.py::test_spawn_capture_processkit",
            "value": 132.01817236237338,
            "unit": "iter/sec",
            "range": "stddev: 0.00010986017522338652",
            "extra": "mean: 7.574714769229838 msec\nrounds: 130"
          },
          {
            "name": "benchmarks/test_spawn_capture.py::test_spawn_capture_subprocess",
            "value": 132.03474969762428,
            "unit": "iter/sec",
            "range": "stddev: 0.00007916410906691222",
            "extra": "mean: 7.573763742424796 msec\nrounds: 132"
          },
          {
            "name": "benchmarks/test_spawn_capture.py::test_spawn_capture_asyncio_subprocess",
            "value": 129.77244313521766,
            "unit": "iter/sec",
            "range": "stddev: 0.00016451385647583478",
            "extra": "mean: 7.705796206348988 msec\nrounds: 126"
          },
          {
            "name": "benchmarks/test_streaming_throughput.py::test_stdout_lines_throughput",
            "value": 6.161603878552139,
            "unit": "iter/sec",
            "range": "stddev: 0.001546834860092623",
            "extra": "mean: 162.2954055000013 msec\nrounds: 6"
          },
          {
            "name": "benchmarks/test_supervisor.py::test_live_supervisor_session_restarts",
            "value": 15.248655382146174,
            "unit": "iter/sec",
            "range": "stddev: 0.00047818482823069365",
            "extra": "mean: 65.57955274999827 msec\nrounds: 16"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "dependabot[bot]",
            "username": "dependabot[bot]",
            "email": "49699333+dependabot[bot]@users.noreply.github.com"
          },
          "committer": {
            "name": "Zhelezniakou Anton",
            "username": "ZelAnton",
            "email": "github@zelanton.net"
          },
          "id": "e56827e7c1d0bcfb445cda9595a4cc2f42a7f5a5",
          "message": "Update: Bump the python-dependencies group with 4 updates\n\nBumps the python-dependencies group with 4 updates: [maturin](https://github.com/pyo3/maturin), [ruff](https://github.com/astral-sh/ruff), [hypothesis](https://github.com/HypothesisWorks/hypothesis) and [pytest-benchmark](https://github.com/ionelmc/pytest-benchmark).\n\n\nUpdates `maturin` from 1.14.1 to 1.15.0\n- [Release notes](https://github.com/pyo3/maturin/releases)\n- [Changelog](https://github.com/PyO3/maturin/blob/main/Changelog.md)\n- [Commits](https://github.com/pyo3/maturin/compare/v1.14.1...v1.15.0)\n\nUpdates `ruff` from 0.16.4 to 0.16.5\n- [Release notes](https://github.com/astral-sh/ruff/releases)\n- [Changelog](https://github.com/astral-sh/ruff/blob/main/CHANGELOG.md)\n- [Commits](https://github.com/astral-sh/ruff/compare/0.16.4...0.16.5)\n\nUpdates `hypothesis` from 6.165.10 to 6.167.0\n- [Release notes](https://github.com/HypothesisWorks/hypothesis/releases)\n- [Commits](https://github.com/HypothesisWorks/hypothesis/compare/v6.165.10...v6.167.0)\n\nUpdates `pytest-benchmark` from 5.2.3 to 5.3.0\n- [Release notes](https://github.com/ionelmc/pytest-benchmark/releases)\n- [Changelog](https://github.com/ionelmc/pytest-benchmark/blob/master/CHANGELOG.rst)\n- [Commits](https://github.com/ionelmc/pytest-benchmark/compare/v5.2.3...v5.3.0)\n\n---\nupdated-dependencies:\n- dependency-name: maturin\n  dependency-version: 1.15.0\n  dependency-type: direct:development\n  update-type: version-update:semver-minor\n  dependency-group: python-dependencies\n- dependency-name: ruff\n  dependency-version: 0.16.5\n  dependency-type: direct:development\n  update-type: version-update:semver-patch\n  dependency-group: python-dependencies\n- dependency-name: hypothesis\n  dependency-version: 6.167.0\n  dependency-type: direct:development\n  update-type: version-update:semver-minor\n  dependency-group: python-dependencies\n- dependency-name: pytest-benchmark\n  dependency-version: 5.3.0\n  dependency-type: direct:development\n  update-type: version-update:semver-minor\n  dependency-group: python-dependencies\n...\n\nSigned-off-by: dependabot[bot] <support@github.com>",
          "timestamp": "2026-09-02T05:35:51Z",
          "url": "https://github.com/ZelAnton/processkit-py/commit/e56827e7c1d0bcfb445cda9595a4cc2f42a7f5a5"
        },
        "date": 1792052794176,
        "tool": "pytest",
        "benches": [
          {
            "name": "benchmarks/test_aoutput_as_completed.py::test_aoutput_as_completed_throughput",
            "value": 20.6299983320548,
            "unit": "iter/sec",
            "range": "stddev: 0.003196194762251955",
            "extra": "mean: 48.47310134999887 msec\nrounds: 20"
          },
          {
            "name": "benchmarks/test_lifecycle_events.py::test_lifecycle_events_throughput",
            "value": 40.137289489232565,
            "unit": "iter/sec",
            "range": "stddev: 0.0008530496054297673",
            "extra": "mean: 24.91448756818183 msec\nrounds: 44"
          },
          {
            "name": "benchmarks/test_output_all.py::test_output_all_concurrency[1]",
            "value": 126.03083708381351,
            "unit": "iter/sec",
            "range": "stddev: 0.0003627574359240991",
            "extra": "mean: 7.9345660406506395 msec\nrounds: 123"
          },
          {
            "name": "benchmarks/test_output_all.py::test_output_all_concurrency[10]",
            "value": 32.3223485434708,
            "unit": "iter/sec",
            "range": "stddev: 0.0018044159284266814",
            "extra": "mean: 30.938345914285442 msec\nrounds: 35"
          },
          {
            "name": "benchmarks/test_output_all.py::test_output_all_concurrency[50]",
            "value": 6.650583023360612,
            "unit": "iter/sec",
            "range": "stddev: 0.003406257513176956",
            "extra": "mean: 150.3627571428601 msec\nrounds: 7"
          },
          {
            "name": "benchmarks/test_output_all.py::test_aoutput_all_concurrency[1]",
            "value": 120.0494917522092,
            "unit": "iter/sec",
            "range": "stddev: 0.00022548508065351668",
            "extra": "mean: 8.329897823008462 msec\nrounds: 113"
          },
          {
            "name": "benchmarks/test_output_all.py::test_aoutput_all_concurrency[10]",
            "value": 32.3363986749273,
            "unit": "iter/sec",
            "range": "stddev: 0.001749204232707442",
            "extra": "mean: 30.924903235293502 msec\nrounds: 34"
          },
          {
            "name": "benchmarks/test_output_all.py::test_aoutput_all_concurrency[50]",
            "value": 6.269145691068031,
            "unit": "iter/sec",
            "range": "stddev: 0.00899627244075129",
            "extra": "mean: 159.51136714285497 msec\nrounds: 7"
          },
          {
            "name": "benchmarks/test_process_group.py::test_process_group_start_exit",
            "value": 126.68023878961428,
            "unit": "iter/sec",
            "range": "stddev: 0.0002232636055246361",
            "extra": "mean: 7.893891024793235 msec\nrounds: 121"
          },
          {
            "name": "benchmarks/test_pty.py::test_pty_output_relay",
            "value": 80.58432205272767,
            "unit": "iter/sec",
            "range": "stddev: 0.00044235375146224056",
            "extra": "mean: 12.40936170370315 msec\nrounds: 81"
          },
          {
            "name": "benchmarks/test_spawn_capture.py::test_spawn_capture_processkit",
            "value": 123.18834337611987,
            "unit": "iter/sec",
            "range": "stddev: 0.00021285953772579402",
            "extra": "mean: 8.11765117213071 msec\nrounds: 122"
          },
          {
            "name": "benchmarks/test_spawn_capture.py::test_spawn_capture_subprocess",
            "value": 127.69094557958591,
            "unit": "iter/sec",
            "range": "stddev: 0.00020912531716866194",
            "extra": "mean: 7.831408840000564 msec\nrounds: 125"
          },
          {
            "name": "benchmarks/test_spawn_capture.py::test_spawn_capture_asyncio_subprocess",
            "value": 126.13705800448761,
            "unit": "iter/sec",
            "range": "stddev: 0.00018279066822424008",
            "extra": "mean: 7.927884285714217 msec\nrounds: 119"
          },
          {
            "name": "benchmarks/test_streaming_throughput.py::test_stdout_lines_throughput",
            "value": 5.86078336799228,
            "unit": "iter/sec",
            "range": "stddev: 0.004808694965476851",
            "extra": "mean: 170.62565483333478 msec\nrounds: 6"
          },
          {
            "name": "benchmarks/test_supervisor.py::test_live_supervisor_session_restarts",
            "value": 14.369445012476678,
            "unit": "iter/sec",
            "range": "stddev: 0.001251411313053211",
            "extra": "mean: 69.59211014285671 msec\nrounds: 14"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "dependabot[bot]",
            "username": "dependabot[bot]",
            "email": "49699333+dependabot[bot]@users.noreply.github.com"
          },
          "committer": {
            "name": "Zhelezniakou Anton",
            "username": "ZelAnton",
            "email": "github@zelanton.net"
          },
          "id": "e56827e7c1d0bcfb445cda9595a4cc2f42a7f5a5",
          "message": "Update: Bump the python-dependencies group with 4 updates\n\nBumps the python-dependencies group with 4 updates: [maturin](https://github.com/pyo3/maturin), [ruff](https://github.com/astral-sh/ruff), [hypothesis](https://github.com/HypothesisWorks/hypothesis) and [pytest-benchmark](https://github.com/ionelmc/pytest-benchmark).\n\n\nUpdates `maturin` from 1.14.1 to 1.15.0\n- [Release notes](https://github.com/pyo3/maturin/releases)\n- [Changelog](https://github.com/PyO3/maturin/blob/main/Changelog.md)\n- [Commits](https://github.com/pyo3/maturin/compare/v1.14.1...v1.15.0)\n\nUpdates `ruff` from 0.16.4 to 0.16.5\n- [Release notes](https://github.com/astral-sh/ruff/releases)\n- [Changelog](https://github.com/astral-sh/ruff/blob/main/CHANGELOG.md)\n- [Commits](https://github.com/astral-sh/ruff/compare/0.16.4...0.16.5)\n\nUpdates `hypothesis` from 6.165.10 to 6.167.0\n- [Release notes](https://github.com/HypothesisWorks/hypothesis/releases)\n- [Commits](https://github.com/HypothesisWorks/hypothesis/compare/v6.165.10...v6.167.0)\n\nUpdates `pytest-benchmark` from 5.2.3 to 5.3.0\n- [Release notes](https://github.com/ionelmc/pytest-benchmark/releases)\n- [Changelog](https://github.com/ionelmc/pytest-benchmark/blob/master/CHANGELOG.rst)\n- [Commits](https://github.com/ionelmc/pytest-benchmark/compare/v5.2.3...v5.3.0)\n\n---\nupdated-dependencies:\n- dependency-name: maturin\n  dependency-version: 1.15.0\n  dependency-type: direct:development\n  update-type: version-update:semver-minor\n  dependency-group: python-dependencies\n- dependency-name: ruff\n  dependency-version: 0.16.5\n  dependency-type: direct:development\n  update-type: version-update:semver-patch\n  dependency-group: python-dependencies\n- dependency-name: hypothesis\n  dependency-version: 6.167.0\n  dependency-type: direct:development\n  update-type: version-update:semver-minor\n  dependency-group: python-dependencies\n- dependency-name: pytest-benchmark\n  dependency-version: 5.3.0\n  dependency-type: direct:development\n  update-type: version-update:semver-minor\n  dependency-group: python-dependencies\n...\n\nSigned-off-by: dependabot[bot] <support@github.com>",
          "timestamp": "2026-09-02T05:35:51Z",
          "url": "https://github.com/ZelAnton/processkit-py/commit/e56827e7c1d0bcfb445cda9595a4cc2f42a7f5a5"
        },
        "date": 1792138143959,
        "tool": "pytest",
        "benches": [
          {
            "name": "benchmarks/test_aoutput_as_completed.py::test_aoutput_as_completed_throughput",
            "value": 20.143347225649055,
            "unit": "iter/sec",
            "range": "stddev: 0.0020502484523100746",
            "extra": "mean: 49.64418221052525 msec\nrounds: 19"
          },
          {
            "name": "benchmarks/test_lifecycle_events.py::test_lifecycle_events_throughput",
            "value": 32.90394053214479,
            "unit": "iter/sec",
            "range": "stddev: 0.0012451520638798415",
            "extra": "mean: 30.39149669697074 msec\nrounds: 33"
          },
          {
            "name": "benchmarks/test_output_all.py::test_output_all_concurrency[1]",
            "value": 111.2328432721293,
            "unit": "iter/sec",
            "range": "stddev: 0.00020999796607633228",
            "extra": "mean: 8.990150485981166 msec\nrounds: 107"
          },
          {
            "name": "benchmarks/test_output_all.py::test_output_all_concurrency[10]",
            "value": 30.954164520286895,
            "unit": "iter/sec",
            "range": "stddev: 0.0010759047573951918",
            "extra": "mean: 32.3058307499986 msec\nrounds: 32"
          },
          {
            "name": "benchmarks/test_output_all.py::test_output_all_concurrency[50]",
            "value": 6.070008528341617,
            "unit": "iter/sec",
            "range": "stddev: 0.0020241088973388275",
            "extra": "mean: 164.7444143333369 msec\nrounds: 6"
          },
          {
            "name": "benchmarks/test_output_all.py::test_aoutput_all_concurrency[1]",
            "value": 109.07333553505484,
            "unit": "iter/sec",
            "range": "stddev: 0.0002301665318202698",
            "extra": "mean: 9.168143571428713 msec\nrounds: 105"
          },
          {
            "name": "benchmarks/test_output_all.py::test_aoutput_all_concurrency[10]",
            "value": 30.41916383142877,
            "unit": "iter/sec",
            "range": "stddev: 0.0009575926576196397",
            "extra": "mean: 32.87401341935672 msec\nrounds: 31"
          },
          {
            "name": "benchmarks/test_output_all.py::test_aoutput_all_concurrency[50]",
            "value": 6.041430825929111,
            "unit": "iter/sec",
            "range": "stddev: 0.0009452800353169545",
            "extra": "mean: 165.52370271428376 msec\nrounds: 7"
          },
          {
            "name": "benchmarks/test_process_group.py::test_process_group_start_exit",
            "value": 112.60943500423883,
            "unit": "iter/sec",
            "range": "stddev: 0.00010513498185496808",
            "extra": "mean: 8.880250575472278 msec\nrounds: 106"
          },
          {
            "name": "benchmarks/test_pty.py::test_pty_output_relay",
            "value": 73.1614488151194,
            "unit": "iter/sec",
            "range": "stddev: 0.0002256937034038814",
            "extra": "mean: 13.668400724636033 msec\nrounds: 69"
          },
          {
            "name": "benchmarks/test_spawn_capture.py::test_spawn_capture_processkit",
            "value": 112.07511811569327,
            "unit": "iter/sec",
            "range": "stddev: 0.00011552652005123541",
            "extra": "mean: 8.922587072071757 msec\nrounds: 111"
          },
          {
            "name": "benchmarks/test_spawn_capture.py::test_spawn_capture_subprocess",
            "value": 114.29831187198184,
            "unit": "iter/sec",
            "range": "stddev: 0.00008032161101666666",
            "extra": "mean: 8.749035603605725 msec\nrounds: 111"
          },
          {
            "name": "benchmarks/test_spawn_capture.py::test_spawn_capture_asyncio_subprocess",
            "value": 111.70401223878525,
            "unit": "iter/sec",
            "range": "stddev: 0.00009055486289299869",
            "extra": "mean: 8.952229915093287 msec\nrounds: 106"
          },
          {
            "name": "benchmarks/test_streaming_throughput.py::test_stdout_lines_throughput",
            "value": 4.381431710082217,
            "unit": "iter/sec",
            "range": "stddev: 0.0036535408205098036",
            "extra": "mean: 228.23589779999907 msec\nrounds: 5"
          },
          {
            "name": "benchmarks/test_supervisor.py::test_live_supervisor_session_restarts",
            "value": 13.297682007247301,
            "unit": "iter/sec",
            "range": "stddev: 0.00034711151789738935",
            "extra": "mean: 75.20107635714217 msec\nrounds: 14"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "dependabot[bot]",
            "username": "dependabot[bot]",
            "email": "49699333+dependabot[bot]@users.noreply.github.com"
          },
          "committer": {
            "name": "Zhelezniakou Anton",
            "username": "ZelAnton",
            "email": "github@zelanton.net"
          },
          "id": "e56827e7c1d0bcfb445cda9595a4cc2f42a7f5a5",
          "message": "Update: Bump the python-dependencies group with 4 updates\n\nBumps the python-dependencies group with 4 updates: [maturin](https://github.com/pyo3/maturin), [ruff](https://github.com/astral-sh/ruff), [hypothesis](https://github.com/HypothesisWorks/hypothesis) and [pytest-benchmark](https://github.com/ionelmc/pytest-benchmark).\n\n\nUpdates `maturin` from 1.14.1 to 1.15.0\n- [Release notes](https://github.com/pyo3/maturin/releases)\n- [Changelog](https://github.com/PyO3/maturin/blob/main/Changelog.md)\n- [Commits](https://github.com/pyo3/maturin/compare/v1.14.1...v1.15.0)\n\nUpdates `ruff` from 0.16.4 to 0.16.5\n- [Release notes](https://github.com/astral-sh/ruff/releases)\n- [Changelog](https://github.com/astral-sh/ruff/blob/main/CHANGELOG.md)\n- [Commits](https://github.com/astral-sh/ruff/compare/0.16.4...0.16.5)\n\nUpdates `hypothesis` from 6.165.10 to 6.167.0\n- [Release notes](https://github.com/HypothesisWorks/hypothesis/releases)\n- [Commits](https://github.com/HypothesisWorks/hypothesis/compare/v6.165.10...v6.167.0)\n\nUpdates `pytest-benchmark` from 5.2.3 to 5.3.0\n- [Release notes](https://github.com/ionelmc/pytest-benchmark/releases)\n- [Changelog](https://github.com/ionelmc/pytest-benchmark/blob/master/CHANGELOG.rst)\n- [Commits](https://github.com/ionelmc/pytest-benchmark/compare/v5.2.3...v5.3.0)\n\n---\nupdated-dependencies:\n- dependency-name: maturin\n  dependency-version: 1.15.0\n  dependency-type: direct:development\n  update-type: version-update:semver-minor\n  dependency-group: python-dependencies\n- dependency-name: ruff\n  dependency-version: 0.16.5\n  dependency-type: direct:development\n  update-type: version-update:semver-patch\n  dependency-group: python-dependencies\n- dependency-name: hypothesis\n  dependency-version: 6.167.0\n  dependency-type: direct:development\n  update-type: version-update:semver-minor\n  dependency-group: python-dependencies\n- dependency-name: pytest-benchmark\n  dependency-version: 5.3.0\n  dependency-type: direct:development\n  update-type: version-update:semver-minor\n  dependency-group: python-dependencies\n...\n\nSigned-off-by: dependabot[bot] <support@github.com>",
          "timestamp": "2026-09-02T05:35:51Z",
          "url": "https://github.com/ZelAnton/processkit-py/commit/e56827e7c1d0bcfb445cda9595a4cc2f42a7f5a5"
        },
        "date": 1792223199431,
        "tool": "pytest",
        "benches": [
          {
            "name": "benchmarks/test_aoutput_as_completed.py::test_aoutput_as_completed_throughput",
            "value": 13.615108191226506,
            "unit": "iter/sec",
            "range": "stddev: 0.005019463163487718",
            "extra": "mean: 73.4478188461546 msec\nrounds: 13"
          },
          {
            "name": "benchmarks/test_lifecycle_events.py::test_lifecycle_events_throughput",
            "value": 20.301556003726965,
            "unit": "iter/sec",
            "range": "stddev: 0.0061082320236162",
            "extra": "mean: 49.25730814999696 msec\nrounds: 20"
          },
          {
            "name": "benchmarks/test_output_all.py::test_output_all_concurrency[1]",
            "value": 82.51027186444209,
            "unit": "iter/sec",
            "range": "stddev: 0.00027531775080129746",
            "extra": "mean: 12.119703127907778 msec\nrounds: 86"
          },
          {
            "name": "benchmarks/test_output_all.py::test_output_all_concurrency[10]",
            "value": 22.45885498951172,
            "unit": "iter/sec",
            "range": "stddev: 0.00162622575022663",
            "extra": "mean: 44.52586743478239 msec\nrounds: 23"
          },
          {
            "name": "benchmarks/test_output_all.py::test_output_all_concurrency[50]",
            "value": 4.491138717883593,
            "unit": "iter/sec",
            "range": "stddev: 0.0024302492688589765",
            "extra": "mean: 222.66067979998638 msec\nrounds: 5"
          },
          {
            "name": "benchmarks/test_output_all.py::test_aoutput_all_concurrency[1]",
            "value": 81.16580882225661,
            "unit": "iter/sec",
            "range": "stddev: 0.0003780009727803531",
            "extra": "mean: 12.320458756098644 msec\nrounds: 82"
          },
          {
            "name": "benchmarks/test_output_all.py::test_aoutput_all_concurrency[10]",
            "value": 21.297357537524544,
            "unit": "iter/sec",
            "range": "stddev: 0.0012588223159710414",
            "extra": "mean: 46.95418190909673 msec\nrounds: 22"
          },
          {
            "name": "benchmarks/test_output_all.py::test_aoutput_all_concurrency[50]",
            "value": 4.44041628824551,
            "unit": "iter/sec",
            "range": "stddev: 0.0036529983745451984",
            "extra": "mean: 225.2041104 msec\nrounds: 5"
          },
          {
            "name": "benchmarks/test_process_group.py::test_process_group_start_exit",
            "value": 79.82068146038579,
            "unit": "iter/sec",
            "range": "stddev: 0.00037502420688446573",
            "extra": "mean: 12.528081465907931 msec\nrounds: 88"
          },
          {
            "name": "benchmarks/test_pty.py::test_pty_output_relay",
            "value": 50.27725017362908,
            "unit": "iter/sec",
            "range": "stddev: 0.0005841887379717481",
            "extra": "mean: 19.88971148077048 msec\nrounds: 52"
          },
          {
            "name": "benchmarks/test_spawn_capture.py::test_spawn_capture_processkit",
            "value": 76.98900454928052,
            "unit": "iter/sec",
            "range": "stddev: 0.00035751920418536175",
            "extra": "mean: 12.988867772149225 msec\nrounds: 79"
          },
          {
            "name": "benchmarks/test_spawn_capture.py::test_spawn_capture_subprocess",
            "value": 81.07098393105298,
            "unit": "iter/sec",
            "range": "stddev: 0.000349196593451762",
            "extra": "mean: 12.334869413333536 msec\nrounds: 75"
          },
          {
            "name": "benchmarks/test_spawn_capture.py::test_spawn_capture_asyncio_subprocess",
            "value": 78.83132319103761,
            "unit": "iter/sec",
            "range": "stddev: 0.00045291304398166916",
            "extra": "mean: 12.685312887323079 msec\nrounds: 71"
          },
          {
            "name": "benchmarks/test_streaming_throughput.py::test_stdout_lines_throughput",
            "value": 2.514132045592986,
            "unit": "iter/sec",
            "range": "stddev: 0.03631204330937424",
            "extra": "mean: 397.7515826000058 msec\nrounds: 5"
          },
          {
            "name": "benchmarks/test_supervisor.py::test_live_supervisor_session_restarts",
            "value": 9.768663033388897,
            "unit": "iter/sec",
            "range": "stddev: 0.0011049864835729897",
            "extra": "mean: 102.36815381818784 msec\nrounds: 11"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "dependabot[bot]",
            "username": "dependabot[bot]",
            "email": "49699333+dependabot[bot]@users.noreply.github.com"
          },
          "committer": {
            "name": "Zhelezniakou Anton",
            "username": "ZelAnton",
            "email": "github@zelanton.net"
          },
          "id": "e56827e7c1d0bcfb445cda9595a4cc2f42a7f5a5",
          "message": "Update: Bump the python-dependencies group with 4 updates\n\nBumps the python-dependencies group with 4 updates: [maturin](https://github.com/pyo3/maturin), [ruff](https://github.com/astral-sh/ruff), [hypothesis](https://github.com/HypothesisWorks/hypothesis) and [pytest-benchmark](https://github.com/ionelmc/pytest-benchmark).\n\n\nUpdates `maturin` from 1.14.1 to 1.15.0\n- [Release notes](https://github.com/pyo3/maturin/releases)\n- [Changelog](https://github.com/PyO3/maturin/blob/main/Changelog.md)\n- [Commits](https://github.com/pyo3/maturin/compare/v1.14.1...v1.15.0)\n\nUpdates `ruff` from 0.16.4 to 0.16.5\n- [Release notes](https://github.com/astral-sh/ruff/releases)\n- [Changelog](https://github.com/astral-sh/ruff/blob/main/CHANGELOG.md)\n- [Commits](https://github.com/astral-sh/ruff/compare/0.16.4...0.16.5)\n\nUpdates `hypothesis` from 6.165.10 to 6.167.0\n- [Release notes](https://github.com/HypothesisWorks/hypothesis/releases)\n- [Commits](https://github.com/HypothesisWorks/hypothesis/compare/v6.165.10...v6.167.0)\n\nUpdates `pytest-benchmark` from 5.2.3 to 5.3.0\n- [Release notes](https://github.com/ionelmc/pytest-benchmark/releases)\n- [Changelog](https://github.com/ionelmc/pytest-benchmark/blob/master/CHANGELOG.rst)\n- [Commits](https://github.com/ionelmc/pytest-benchmark/compare/v5.2.3...v5.3.0)\n\n---\nupdated-dependencies:\n- dependency-name: maturin\n  dependency-version: 1.15.0\n  dependency-type: direct:development\n  update-type: version-update:semver-minor\n  dependency-group: python-dependencies\n- dependency-name: ruff\n  dependency-version: 0.16.5\n  dependency-type: direct:development\n  update-type: version-update:semver-patch\n  dependency-group: python-dependencies\n- dependency-name: hypothesis\n  dependency-version: 6.167.0\n  dependency-type: direct:development\n  update-type: version-update:semver-minor\n  dependency-group: python-dependencies\n- dependency-name: pytest-benchmark\n  dependency-version: 5.3.0\n  dependency-type: direct:development\n  update-type: version-update:semver-minor\n  dependency-group: python-dependencies\n...\n\nSigned-off-by: dependabot[bot] <support@github.com>",
          "timestamp": "2026-09-02T05:35:51Z",
          "url": "https://github.com/ZelAnton/processkit-py/commit/e56827e7c1d0bcfb445cda9595a4cc2f42a7f5a5"
        },
        "date": 1792310469114,
        "tool": "pytest",
        "benches": [
          {
            "name": "benchmarks/test_aoutput_as_completed.py::test_aoutput_as_completed_throughput",
            "value": 15.26784319295588,
            "unit": "iter/sec",
            "range": "stddev: 0.002361596885989543",
            "extra": "mean: 65.49713586666712 msec\nrounds: 15"
          },
          {
            "name": "benchmarks/test_lifecycle_events.py::test_lifecycle_events_throughput",
            "value": 20.285334077118723,
            "unit": "iter/sec",
            "range": "stddev: 0.005932988732981404",
            "extra": "mean: 49.29669859999848 msec\nrounds: 20"
          },
          {
            "name": "benchmarks/test_output_all.py::test_output_all_concurrency[1]",
            "value": 91.88661127849231,
            "unit": "iter/sec",
            "range": "stddev: 0.0001402881978778552",
            "extra": "mean: 10.882978336954599 msec\nrounds: 92"
          },
          {
            "name": "benchmarks/test_output_all.py::test_output_all_concurrency[10]",
            "value": 23.733841739242866,
            "unit": "iter/sec",
            "range": "stddev: 0.0014177166700451885",
            "extra": "mean: 42.13392888461643 msec\nrounds: 26"
          },
          {
            "name": "benchmarks/test_output_all.py::test_output_all_concurrency[50]",
            "value": 4.720044258231363,
            "unit": "iter/sec",
            "range": "stddev: 0.0014423930214591194",
            "extra": "mean: 211.8624201999978 msec\nrounds: 5"
          },
          {
            "name": "benchmarks/test_output_all.py::test_aoutput_all_concurrency[1]",
            "value": 89.12845475208856,
            "unit": "iter/sec",
            "range": "stddev: 0.00021600224976124686",
            "extra": "mean: 11.219761441859474 msec\nrounds: 86"
          },
          {
            "name": "benchmarks/test_output_all.py::test_aoutput_all_concurrency[10]",
            "value": 23.530766906186802,
            "unit": "iter/sec",
            "range": "stddev: 0.0011340429502058218",
            "extra": "mean: 42.49755241666501 msec\nrounds: 24"
          },
          {
            "name": "benchmarks/test_output_all.py::test_aoutput_all_concurrency[50]",
            "value": 4.758989916839701,
            "unit": "iter/sec",
            "range": "stddev: 0.002712792406837848",
            "extra": "mean: 210.12862339999856 msec\nrounds: 5"
          },
          {
            "name": "benchmarks/test_process_group.py::test_process_group_start_exit",
            "value": 93.16904789566613,
            "unit": "iter/sec",
            "range": "stddev: 0.00008644464470379124",
            "extra": "mean: 10.733178266668927 msec\nrounds: 90"
          },
          {
            "name": "benchmarks/test_pty.py::test_pty_output_relay",
            "value": 60.02912613201222,
            "unit": "iter/sec",
            "range": "stddev: 0.0003544192391495554",
            "extra": "mean: 16.658579999996398 msec\nrounds: 58"
          },
          {
            "name": "benchmarks/test_spawn_capture.py::test_spawn_capture_processkit",
            "value": 92.66179470757918,
            "unit": "iter/sec",
            "range": "stddev: 0.00011102602075090516",
            "extra": "mean: 10.791934293478626 msec\nrounds: 92"
          },
          {
            "name": "benchmarks/test_spawn_capture.py::test_spawn_capture_subprocess",
            "value": 93.88537125360837,
            "unit": "iter/sec",
            "range": "stddev: 0.00009377978647709006",
            "extra": "mean: 10.651286634408086 msec\nrounds: 93"
          },
          {
            "name": "benchmarks/test_spawn_capture.py::test_spawn_capture_asyncio_subprocess",
            "value": 91.47396488004128,
            "unit": "iter/sec",
            "range": "stddev: 0.00008708404617136646",
            "extra": "mean: 10.932072325840444 msec\nrounds: 89"
          },
          {
            "name": "benchmarks/test_streaming_throughput.py::test_stdout_lines_throughput",
            "value": 2.3917588233903984,
            "unit": "iter/sec",
            "range": "stddev: 0.013572261925216102",
            "extra": "mean: 418.1023563999929 msec\nrounds: 5"
          },
          {
            "name": "benchmarks/test_supervisor.py::test_live_supervisor_session_restarts",
            "value": 11.353092608917386,
            "unit": "iter/sec",
            "range": "stddev: 0.0004573652303719865",
            "extra": "mean: 88.08172666666536 msec\nrounds: 12"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "dependabot[bot]",
            "username": "dependabot[bot]",
            "email": "49699333+dependabot[bot]@users.noreply.github.com"
          },
          "committer": {
            "name": "Zhelezniakou Anton",
            "username": "ZelAnton",
            "email": "github@zelanton.net"
          },
          "id": "e56827e7c1d0bcfb445cda9595a4cc2f42a7f5a5",
          "message": "Update: Bump the python-dependencies group with 4 updates\n\nBumps the python-dependencies group with 4 updates: [maturin](https://github.com/pyo3/maturin), [ruff](https://github.com/astral-sh/ruff), [hypothesis](https://github.com/HypothesisWorks/hypothesis) and [pytest-benchmark](https://github.com/ionelmc/pytest-benchmark).\n\n\nUpdates `maturin` from 1.14.1 to 1.15.0\n- [Release notes](https://github.com/pyo3/maturin/releases)\n- [Changelog](https://github.com/PyO3/maturin/blob/main/Changelog.md)\n- [Commits](https://github.com/pyo3/maturin/compare/v1.14.1...v1.15.0)\n\nUpdates `ruff` from 0.16.4 to 0.16.5\n- [Release notes](https://github.com/astral-sh/ruff/releases)\n- [Changelog](https://github.com/astral-sh/ruff/blob/main/CHANGELOG.md)\n- [Commits](https://github.com/astral-sh/ruff/compare/0.16.4...0.16.5)\n\nUpdates `hypothesis` from 6.165.10 to 6.167.0\n- [Release notes](https://github.com/HypothesisWorks/hypothesis/releases)\n- [Commits](https://github.com/HypothesisWorks/hypothesis/compare/v6.165.10...v6.167.0)\n\nUpdates `pytest-benchmark` from 5.2.3 to 5.3.0\n- [Release notes](https://github.com/ionelmc/pytest-benchmark/releases)\n- [Changelog](https://github.com/ionelmc/pytest-benchmark/blob/master/CHANGELOG.rst)\n- [Commits](https://github.com/ionelmc/pytest-benchmark/compare/v5.2.3...v5.3.0)\n\n---\nupdated-dependencies:\n- dependency-name: maturin\n  dependency-version: 1.15.0\n  dependency-type: direct:development\n  update-type: version-update:semver-minor\n  dependency-group: python-dependencies\n- dependency-name: ruff\n  dependency-version: 0.16.5\n  dependency-type: direct:development\n  update-type: version-update:semver-patch\n  dependency-group: python-dependencies\n- dependency-name: hypothesis\n  dependency-version: 6.167.0\n  dependency-type: direct:development\n  update-type: version-update:semver-minor\n  dependency-group: python-dependencies\n- dependency-name: pytest-benchmark\n  dependency-version: 5.3.0\n  dependency-type: direct:development\n  update-type: version-update:semver-minor\n  dependency-group: python-dependencies\n...\n\nSigned-off-by: dependabot[bot] <support@github.com>",
          "timestamp": "2026-09-02T05:35:51Z",
          "url": "https://github.com/ZelAnton/processkit-py/commit/e56827e7c1d0bcfb445cda9595a4cc2f42a7f5a5"
        },
        "date": 1792399812623,
        "tool": "pytest",
        "benches": [
          {
            "name": "benchmarks/test_aoutput_as_completed.py::test_aoutput_as_completed_throughput",
            "value": 14.503895963495596,
            "unit": "iter/sec",
            "range": "stddev: 0.004234064800457089",
            "extra": "mean: 68.94699207143162 msec\nrounds: 14"
          },
          {
            "name": "benchmarks/test_lifecycle_events.py::test_lifecycle_events_throughput",
            "value": 20.10727878339538,
            "unit": "iter/sec",
            "range": "stddev: 0.004554901369177576",
            "extra": "mean: 49.733233958331624 msec\nrounds: 24"
          },
          {
            "name": "benchmarks/test_output_all.py::test_output_all_concurrency[1]",
            "value": 87.32702442425554,
            "unit": "iter/sec",
            "range": "stddev: 0.0004955415245538235",
            "extra": "mean: 11.451208908043874 msec\nrounds: 87"
          },
          {
            "name": "benchmarks/test_output_all.py::test_output_all_concurrency[10]",
            "value": 23.079923612250976,
            "unit": "iter/sec",
            "range": "stddev: 0.0015627593984141384",
            "extra": "mean: 43.327699727272645 msec\nrounds: 22"
          },
          {
            "name": "benchmarks/test_output_all.py::test_output_all_concurrency[50]",
            "value": 4.650419554155601,
            "unit": "iter/sec",
            "range": "stddev: 0.003466596780437012",
            "extra": "mean: 215.03436159999865 msec\nrounds: 5"
          },
          {
            "name": "benchmarks/test_output_all.py::test_aoutput_all_concurrency[1]",
            "value": 89.03105275371406,
            "unit": "iter/sec",
            "range": "stddev: 0.0003829787877463146",
            "extra": "mean: 11.232036116278358 msec\nrounds: 86"
          },
          {
            "name": "benchmarks/test_output_all.py::test_aoutput_all_concurrency[10]",
            "value": 23.460956645695106,
            "unit": "iter/sec",
            "range": "stddev: 0.0011568688791507035",
            "extra": "mean: 42.62400783999965 msec\nrounds: 25"
          },
          {
            "name": "benchmarks/test_output_all.py::test_aoutput_all_concurrency[50]",
            "value": 4.475288638954479,
            "unit": "iter/sec",
            "range": "stddev: 0.01295368549783378",
            "extra": "mean: 223.44927460000008 msec\nrounds: 5"
          },
          {
            "name": "benchmarks/test_process_group.py::test_process_group_start_exit",
            "value": 92.11804446689138,
            "unit": "iter/sec",
            "range": "stddev: 0.00016548027278889374",
            "extra": "mean: 10.855636436783188 msec\nrounds: 87"
          },
          {
            "name": "benchmarks/test_pty.py::test_pty_output_relay",
            "value": 59.299774682931734,
            "unit": "iter/sec",
            "range": "stddev: 0.0005724236061290753",
            "extra": "mean: 16.863470482761045 msec\nrounds: 58"
          },
          {
            "name": "benchmarks/test_spawn_capture.py::test_spawn_capture_processkit",
            "value": 92.03287460297781,
            "unit": "iter/sec",
            "range": "stddev: 0.00012192028592690054",
            "extra": "mean: 10.865682554347204 msec\nrounds: 92"
          },
          {
            "name": "benchmarks/test_spawn_capture.py::test_spawn_capture_subprocess",
            "value": 92.64429463947391,
            "unit": "iter/sec",
            "range": "stddev: 0.00021834196560421062",
            "extra": "mean: 10.79397283871078 msec\nrounds: 93"
          },
          {
            "name": "benchmarks/test_spawn_capture.py::test_spawn_capture_asyncio_subprocess",
            "value": 91.15155320265534,
            "unit": "iter/sec",
            "range": "stddev: 0.00016048194238128517",
            "extra": "mean: 10.970740101122807 msec\nrounds: 89"
          },
          {
            "name": "benchmarks/test_streaming_throughput.py::test_stdout_lines_throughput",
            "value": 2.5532724035420085,
            "unit": "iter/sec",
            "range": "stddev: 0.03593501484662604",
            "extra": "mean: 391.65425460000165 msec\nrounds: 5"
          },
          {
            "name": "benchmarks/test_supervisor.py::test_live_supervisor_session_restarts",
            "value": 11.2787253450052,
            "unit": "iter/sec",
            "range": "stddev: 0.0005426273697542656",
            "extra": "mean: 88.66250125000619 msec\nrounds: 12"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "dependabot[bot]",
            "username": "dependabot[bot]",
            "email": "49699333+dependabot[bot]@users.noreply.github.com"
          },
          "committer": {
            "name": "Zhelezniakou Anton",
            "username": "ZelAnton",
            "email": "github@zelanton.net"
          },
          "id": "e56827e7c1d0bcfb445cda9595a4cc2f42a7f5a5",
          "message": "Update: Bump the python-dependencies group with 4 updates\n\nBumps the python-dependencies group with 4 updates: [maturin](https://github.com/pyo3/maturin), [ruff](https://github.com/astral-sh/ruff), [hypothesis](https://github.com/HypothesisWorks/hypothesis) and [pytest-benchmark](https://github.com/ionelmc/pytest-benchmark).\n\n\nUpdates `maturin` from 1.14.1 to 1.15.0\n- [Release notes](https://github.com/pyo3/maturin/releases)\n- [Changelog](https://github.com/PyO3/maturin/blob/main/Changelog.md)\n- [Commits](https://github.com/pyo3/maturin/compare/v1.14.1...v1.15.0)\n\nUpdates `ruff` from 0.16.4 to 0.16.5\n- [Release notes](https://github.com/astral-sh/ruff/releases)\n- [Changelog](https://github.com/astral-sh/ruff/blob/main/CHANGELOG.md)\n- [Commits](https://github.com/astral-sh/ruff/compare/0.16.4...0.16.5)\n\nUpdates `hypothesis` from 6.165.10 to 6.167.0\n- [Release notes](https://github.com/HypothesisWorks/hypothesis/releases)\n- [Commits](https://github.com/HypothesisWorks/hypothesis/compare/v6.165.10...v6.167.0)\n\nUpdates `pytest-benchmark` from 5.2.3 to 5.3.0\n- [Release notes](https://github.com/ionelmc/pytest-benchmark/releases)\n- [Changelog](https://github.com/ionelmc/pytest-benchmark/blob/master/CHANGELOG.rst)\n- [Commits](https://github.com/ionelmc/pytest-benchmark/compare/v5.2.3...v5.3.0)\n\n---\nupdated-dependencies:\n- dependency-name: maturin\n  dependency-version: 1.15.0\n  dependency-type: direct:development\n  update-type: version-update:semver-minor\n  dependency-group: python-dependencies\n- dependency-name: ruff\n  dependency-version: 0.16.5\n  dependency-type: direct:development\n  update-type: version-update:semver-patch\n  dependency-group: python-dependencies\n- dependency-name: hypothesis\n  dependency-version: 6.167.0\n  dependency-type: direct:development\n  update-type: version-update:semver-minor\n  dependency-group: python-dependencies\n- dependency-name: pytest-benchmark\n  dependency-version: 5.3.0\n  dependency-type: direct:development\n  update-type: version-update:semver-minor\n  dependency-group: python-dependencies\n...\n\nSigned-off-by: dependabot[bot] <support@github.com>",
          "timestamp": "2026-09-02T05:35:51Z",
          "url": "https://github.com/ZelAnton/processkit-py/commit/e56827e7c1d0bcfb445cda9595a4cc2f42a7f5a5"
        },
        "date": 1792485001373,
        "tool": "pytest",
        "benches": [
          {
            "name": "benchmarks/test_aoutput_as_completed.py::test_aoutput_as_completed_throughput",
            "value": 21.696169095707237,
            "unit": "iter/sec",
            "range": "stddev: 0.0015869810586770722",
            "extra": "mean: 46.091086199999154 msec\nrounds: 20"
          },
          {
            "name": "benchmarks/test_lifecycle_events.py::test_lifecycle_events_throughput",
            "value": 40.86916638639788,
            "unit": "iter/sec",
            "range": "stddev: 0.000702375833126804",
            "extra": "mean: 24.468323883719368 msec\nrounds: 43"
          },
          {
            "name": "benchmarks/test_output_all.py::test_output_all_concurrency[1]",
            "value": 118.38598761380591,
            "unit": "iter/sec",
            "range": "stddev: 0.00027271101507194377",
            "extra": "mean: 8.446945623853395 msec\nrounds: 109"
          },
          {
            "name": "benchmarks/test_output_all.py::test_output_all_concurrency[10]",
            "value": 30.697377639214437,
            "unit": "iter/sec",
            "range": "stddev: 0.0014275107234774913",
            "extra": "mean: 32.5760725151502 msec\nrounds: 33"
          },
          {
            "name": "benchmarks/test_output_all.py::test_output_all_concurrency[50]",
            "value": 6.314821524546705,
            "unit": "iter/sec",
            "range": "stddev: 0.005547759869882491",
            "extra": "mean: 158.35760299999654 msec\nrounds: 6"
          },
          {
            "name": "benchmarks/test_output_all.py::test_aoutput_all_concurrency[1]",
            "value": 118.05672829711239,
            "unit": "iter/sec",
            "range": "stddev: 0.0003249514442359417",
            "extra": "mean: 8.470504090908808 msec\nrounds: 110"
          },
          {
            "name": "benchmarks/test_output_all.py::test_aoutput_all_concurrency[10]",
            "value": 32.23757010794514,
            "unit": "iter/sec",
            "range": "stddev: 0.0014393961014879343",
            "extra": "mean: 31.01970764705818 msec\nrounds: 34"
          },
          {
            "name": "benchmarks/test_output_all.py::test_aoutput_all_concurrency[50]",
            "value": 6.332604620617249,
            "unit": "iter/sec",
            "range": "stddev: 0.004921916713997101",
            "extra": "mean: 157.91290628571224 msec\nrounds: 7"
          },
          {
            "name": "benchmarks/test_process_group.py::test_process_group_start_exit",
            "value": 115.69799253142556,
            "unit": "iter/sec",
            "range": "stddev: 0.0003620619645909436",
            "extra": "mean: 8.643192315790467 msec\nrounds: 114"
          },
          {
            "name": "benchmarks/test_pty.py::test_pty_output_relay",
            "value": 65.15660429607205,
            "unit": "iter/sec",
            "range": "stddev: 0.0028926054945805206",
            "extra": "mean: 15.347638367647173 msec\nrounds: 68"
          },
          {
            "name": "benchmarks/test_spawn_capture.py::test_spawn_capture_processkit",
            "value": 117.10186594113026,
            "unit": "iter/sec",
            "range": "stddev: 0.0005751724503141621",
            "extra": "mean: 8.539573575221443 msec\nrounds: 113"
          },
          {
            "name": "benchmarks/test_spawn_capture.py::test_spawn_capture_subprocess",
            "value": 124.74928736521497,
            "unit": "iter/sec",
            "range": "stddev: 0.00025387181888888435",
            "extra": "mean: 8.016077855999356 msec\nrounds: 125"
          },
          {
            "name": "benchmarks/test_spawn_capture.py::test_spawn_capture_asyncio_subprocess",
            "value": 118.21229378363992,
            "unit": "iter/sec",
            "range": "stddev: 0.000469641390338025",
            "extra": "mean: 8.45935704310304 msec\nrounds: 116"
          },
          {
            "name": "benchmarks/test_streaming_throughput.py::test_stdout_lines_throughput",
            "value": 6.1433572745756075,
            "unit": "iter/sec",
            "range": "stddev: 0.0034873758554745467",
            "extra": "mean: 162.77744485714965 msec\nrounds: 7"
          },
          {
            "name": "benchmarks/test_supervisor.py::test_live_supervisor_session_restarts",
            "value": 14.406448238640124,
            "unit": "iter/sec",
            "range": "stddev: 0.002252986648310889",
            "extra": "mean: 69.41336153333472 msec\nrounds: 15"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "dependabot[bot]",
            "username": "dependabot[bot]",
            "email": "49699333+dependabot[bot]@users.noreply.github.com"
          },
          "committer": {
            "name": "Zhelezniakou Anton",
            "username": "ZelAnton",
            "email": "github@zelanton.net"
          },
          "id": "e56827e7c1d0bcfb445cda9595a4cc2f42a7f5a5",
          "message": "Update: Bump the python-dependencies group with 4 updates\n\nBumps the python-dependencies group with 4 updates: [maturin](https://github.com/pyo3/maturin), [ruff](https://github.com/astral-sh/ruff), [hypothesis](https://github.com/HypothesisWorks/hypothesis) and [pytest-benchmark](https://github.com/ionelmc/pytest-benchmark).\n\n\nUpdates `maturin` from 1.14.1 to 1.15.0\n- [Release notes](https://github.com/pyo3/maturin/releases)\n- [Changelog](https://github.com/PyO3/maturin/blob/main/Changelog.md)\n- [Commits](https://github.com/pyo3/maturin/compare/v1.14.1...v1.15.0)\n\nUpdates `ruff` from 0.16.4 to 0.16.5\n- [Release notes](https://github.com/astral-sh/ruff/releases)\n- [Changelog](https://github.com/astral-sh/ruff/blob/main/CHANGELOG.md)\n- [Commits](https://github.com/astral-sh/ruff/compare/0.16.4...0.16.5)\n\nUpdates `hypothesis` from 6.165.10 to 6.167.0\n- [Release notes](https://github.com/HypothesisWorks/hypothesis/releases)\n- [Commits](https://github.com/HypothesisWorks/hypothesis/compare/v6.165.10...v6.167.0)\n\nUpdates `pytest-benchmark` from 5.2.3 to 5.3.0\n- [Release notes](https://github.com/ionelmc/pytest-benchmark/releases)\n- [Changelog](https://github.com/ionelmc/pytest-benchmark/blob/master/CHANGELOG.rst)\n- [Commits](https://github.com/ionelmc/pytest-benchmark/compare/v5.2.3...v5.3.0)\n\n---\nupdated-dependencies:\n- dependency-name: maturin\n  dependency-version: 1.15.0\n  dependency-type: direct:development\n  update-type: version-update:semver-minor\n  dependency-group: python-dependencies\n- dependency-name: ruff\n  dependency-version: 0.16.5\n  dependency-type: direct:development\n  update-type: version-update:semver-patch\n  dependency-group: python-dependencies\n- dependency-name: hypothesis\n  dependency-version: 6.167.0\n  dependency-type: direct:development\n  update-type: version-update:semver-minor\n  dependency-group: python-dependencies\n- dependency-name: pytest-benchmark\n  dependency-version: 5.3.0\n  dependency-type: direct:development\n  update-type: version-update:semver-minor\n  dependency-group: python-dependencies\n...\n\nSigned-off-by: dependabot[bot] <support@github.com>",
          "timestamp": "2026-09-02T05:35:51Z",
          "url": "https://github.com/ZelAnton/processkit-py/commit/e56827e7c1d0bcfb445cda9595a4cc2f42a7f5a5"
        },
        "date": 1792571574565,
        "tool": "pytest",
        "benches": [
          {
            "name": "benchmarks/test_aoutput_as_completed.py::test_aoutput_as_completed_throughput",
            "value": 14.892068970639261,
            "unit": "iter/sec",
            "range": "stddev: 0.003275513448753929",
            "extra": "mean: 67.14983673333563 msec\nrounds: 15"
          },
          {
            "name": "benchmarks/test_lifecycle_events.py::test_lifecycle_events_throughput",
            "value": 19.388379846286952,
            "unit": "iter/sec",
            "range": "stddev: 0.00455709402903439",
            "extra": "mean: 51.57728535999922 msec\nrounds: 25"
          },
          {
            "name": "benchmarks/test_output_all.py::test_output_all_concurrency[1]",
            "value": 92.3634719971045,
            "unit": "iter/sec",
            "range": "stddev: 0.00014118277304737444",
            "extra": "mean: 10.826790920455537 msec\nrounds: 88"
          },
          {
            "name": "benchmarks/test_output_all.py::test_output_all_concurrency[10]",
            "value": 24.20628539089501,
            "unit": "iter/sec",
            "range": "stddev: 0.0013576318057151075",
            "extra": "mean: 41.31158432000234 msec\nrounds: 25"
          },
          {
            "name": "benchmarks/test_output_all.py::test_output_all_concurrency[50]",
            "value": 4.733566902987395,
            "unit": "iter/sec",
            "range": "stddev: 0.0007239310270996476",
            "extra": "mean: 211.2571809999963 msec\nrounds: 5"
          },
          {
            "name": "benchmarks/test_output_all.py::test_aoutput_all_concurrency[1]",
            "value": 89.35640381022547,
            "unit": "iter/sec",
            "range": "stddev: 0.0002673119074784752",
            "extra": "mean: 11.19113972092916 msec\nrounds: 86"
          },
          {
            "name": "benchmarks/test_output_all.py::test_aoutput_all_concurrency[10]",
            "value": 23.497827459410964,
            "unit": "iter/sec",
            "range": "stddev: 0.0009356192525302339",
            "extra": "mean: 42.55712583332875 msec\nrounds: 24"
          },
          {
            "name": "benchmarks/test_output_all.py::test_aoutput_all_concurrency[50]",
            "value": 4.722701486429426,
            "unit": "iter/sec",
            "range": "stddev: 0.0010110790722674336",
            "extra": "mean: 211.74321579999855 msec\nrounds: 5"
          },
          {
            "name": "benchmarks/test_process_group.py::test_process_group_start_exit",
            "value": 92.36872672018933,
            "unit": "iter/sec",
            "range": "stddev: 0.00016140967733976476",
            "extra": "mean: 10.826175000000589 msec\nrounds: 89"
          },
          {
            "name": "benchmarks/test_pty.py::test_pty_output_relay",
            "value": 58.96783789014352,
            "unit": "iter/sec",
            "range": "stddev: 0.0004878196999025659",
            "extra": "mean: 16.958396912279365 msec\nrounds: 57"
          },
          {
            "name": "benchmarks/test_spawn_capture.py::test_spawn_capture_processkit",
            "value": 92.07754955793453,
            "unit": "iter/sec",
            "range": "stddev: 0.00011304849722737675",
            "extra": "mean: 10.860410651684504 msec\nrounds: 89"
          },
          {
            "name": "benchmarks/test_spawn_capture.py::test_spawn_capture_subprocess",
            "value": 92.6501617908591,
            "unit": "iter/sec",
            "range": "stddev: 0.00014929099024784995",
            "extra": "mean: 10.79328930107341 msec\nrounds: 93"
          },
          {
            "name": "benchmarks/test_spawn_capture.py::test_spawn_capture_asyncio_subprocess",
            "value": 90.48160616754363,
            "unit": "iter/sec",
            "range": "stddev: 0.00013076351658769815",
            "extra": "mean: 11.051970034089724 msec\nrounds: 88"
          },
          {
            "name": "benchmarks/test_streaming_throughput.py::test_stdout_lines_throughput",
            "value": 2.6351723391036037,
            "unit": "iter/sec",
            "range": "stddev: 0.0384744360946545",
            "extra": "mean: 379.4818217999989 msec\nrounds: 5"
          },
          {
            "name": "benchmarks/test_supervisor.py::test_live_supervisor_session_restarts",
            "value": 11.273862892352854,
            "unit": "iter/sec",
            "range": "stddev: 0.0006032181525996209",
            "extra": "mean: 88.70074166666579 msec\nrounds: 12"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "dependabot[bot]",
            "username": "dependabot[bot]",
            "email": "49699333+dependabot[bot]@users.noreply.github.com"
          },
          "committer": {
            "name": "Zhelezniakou Anton",
            "username": "ZelAnton",
            "email": "github@zelanton.net"
          },
          "id": "e56827e7c1d0bcfb445cda9595a4cc2f42a7f5a5",
          "message": "Update: Bump the python-dependencies group with 4 updates\n\nBumps the python-dependencies group with 4 updates: [maturin](https://github.com/pyo3/maturin), [ruff](https://github.com/astral-sh/ruff), [hypothesis](https://github.com/HypothesisWorks/hypothesis) and [pytest-benchmark](https://github.com/ionelmc/pytest-benchmark).\n\n\nUpdates `maturin` from 1.14.1 to 1.15.0\n- [Release notes](https://github.com/pyo3/maturin/releases)\n- [Changelog](https://github.com/PyO3/maturin/blob/main/Changelog.md)\n- [Commits](https://github.com/pyo3/maturin/compare/v1.14.1...v1.15.0)\n\nUpdates `ruff` from 0.16.4 to 0.16.5\n- [Release notes](https://github.com/astral-sh/ruff/releases)\n- [Changelog](https://github.com/astral-sh/ruff/blob/main/CHANGELOG.md)\n- [Commits](https://github.com/astral-sh/ruff/compare/0.16.4...0.16.5)\n\nUpdates `hypothesis` from 6.165.10 to 6.167.0\n- [Release notes](https://github.com/HypothesisWorks/hypothesis/releases)\n- [Commits](https://github.com/HypothesisWorks/hypothesis/compare/v6.165.10...v6.167.0)\n\nUpdates `pytest-benchmark` from 5.2.3 to 5.3.0\n- [Release notes](https://github.com/ionelmc/pytest-benchmark/releases)\n- [Changelog](https://github.com/ionelmc/pytest-benchmark/blob/master/CHANGELOG.rst)\n- [Commits](https://github.com/ionelmc/pytest-benchmark/compare/v5.2.3...v5.3.0)\n\n---\nupdated-dependencies:\n- dependency-name: maturin\n  dependency-version: 1.15.0\n  dependency-type: direct:development\n  update-type: version-update:semver-minor\n  dependency-group: python-dependencies\n- dependency-name: ruff\n  dependency-version: 0.16.5\n  dependency-type: direct:development\n  update-type: version-update:semver-patch\n  dependency-group: python-dependencies\n- dependency-name: hypothesis\n  dependency-version: 6.167.0\n  dependency-type: direct:development\n  update-type: version-update:semver-minor\n  dependency-group: python-dependencies\n- dependency-name: pytest-benchmark\n  dependency-version: 5.3.0\n  dependency-type: direct:development\n  update-type: version-update:semver-minor\n  dependency-group: python-dependencies\n...\n\nSigned-off-by: dependabot[bot] <support@github.com>",
          "timestamp": "2026-09-02T05:35:51Z",
          "url": "https://github.com/ZelAnton/processkit-py/commit/e56827e7c1d0bcfb445cda9595a4cc2f42a7f5a5"
        },
        "date": 1792658110204,
        "tool": "pytest",
        "benches": [
          {
            "name": "benchmarks/test_aoutput_as_completed.py::test_aoutput_as_completed_throughput",
            "value": 19.8628057313728,
            "unit": "iter/sec",
            "range": "stddev: 0.0017746982344205198",
            "extra": "mean: 50.34535470588253 msec\nrounds: 17"
          },
          {
            "name": "benchmarks/test_lifecycle_events.py::test_lifecycle_events_throughput",
            "value": 32.55687289586431,
            "unit": "iter/sec",
            "range": "stddev: 0.004604550085077378",
            "extra": "mean: 30.71548066666531 msec\nrounds: 36"
          },
          {
            "name": "benchmarks/test_output_all.py::test_output_all_concurrency[1]",
            "value": 110.58632571205324,
            "unit": "iter/sec",
            "range": "stddev: 0.00011208287462682187",
            "extra": "mean: 9.042709336449237 msec\nrounds: 107"
          },
          {
            "name": "benchmarks/test_output_all.py::test_output_all_concurrency[10]",
            "value": 30.105931543589588,
            "unit": "iter/sec",
            "range": "stddev: 0.0008945103075290384",
            "extra": "mean: 33.21604576666649 msec\nrounds: 30"
          },
          {
            "name": "benchmarks/test_output_all.py::test_output_all_concurrency[50]",
            "value": 5.9637353068483705,
            "unit": "iter/sec",
            "range": "stddev: 0.0015684392081621085",
            "extra": "mean: 167.6801448333336 msec\nrounds: 6"
          },
          {
            "name": "benchmarks/test_output_all.py::test_aoutput_all_concurrency[1]",
            "value": 107.93794926012994,
            "unit": "iter/sec",
            "range": "stddev: 0.00012360199749575755",
            "extra": "mean: 9.264582168316029 msec\nrounds: 101"
          },
          {
            "name": "benchmarks/test_output_all.py::test_aoutput_all_concurrency[10]",
            "value": 29.688195980998007,
            "unit": "iter/sec",
            "range": "stddev: 0.0009335655170530865",
            "extra": "mean: 33.6834208666654 msec\nrounds: 30"
          },
          {
            "name": "benchmarks/test_output_all.py::test_aoutput_all_concurrency[50]",
            "value": 5.9623379248952615,
            "unit": "iter/sec",
            "range": "stddev: 0.0015279680029210985",
            "extra": "mean: 167.71944371428202 msec\nrounds: 7"
          },
          {
            "name": "benchmarks/test_process_group.py::test_process_group_start_exit",
            "value": 110.6332399924088,
            "unit": "iter/sec",
            "range": "stddev: 0.00009527501042998402",
            "extra": "mean: 9.038874754717622 msec\nrounds: 106"
          },
          {
            "name": "benchmarks/test_pty.py::test_pty_output_relay",
            "value": 67.22085683707172,
            "unit": "iter/sec",
            "range": "stddev: 0.0001892163776441251",
            "extra": "mean: 14.876335218751757 msec\nrounds: 64"
          },
          {
            "name": "benchmarks/test_spawn_capture.py::test_spawn_capture_processkit",
            "value": 110.36557094401668,
            "unit": "iter/sec",
            "range": "stddev: 0.00008909390692266205",
            "extra": "mean: 9.06079669091055 msec\nrounds: 110"
          },
          {
            "name": "benchmarks/test_spawn_capture.py::test_spawn_capture_subprocess",
            "value": 111.8075371076828,
            "unit": "iter/sec",
            "range": "stddev: 0.00009246266737142442",
            "extra": "mean: 8.943940863636872 msec\nrounds: 110"
          },
          {
            "name": "benchmarks/test_spawn_capture.py::test_spawn_capture_asyncio_subprocess",
            "value": 109.25622052199905,
            "unit": "iter/sec",
            "range": "stddev: 0.00008077375674867015",
            "extra": "mean: 9.152796932039646 msec\nrounds: 103"
          },
          {
            "name": "benchmarks/test_streaming_throughput.py::test_stdout_lines_throughput",
            "value": 5.0044662559279445,
            "unit": "iter/sec",
            "range": "stddev: 0.012301112077154416",
            "extra": "mean: 199.82150920000095 msec\nrounds: 5"
          },
          {
            "name": "benchmarks/test_supervisor.py::test_live_supervisor_session_restarts",
            "value": 13.105768304805226,
            "unit": "iter/sec",
            "range": "stddev: 0.00026478583977693193",
            "extra": "mean: 76.30227978571469 msec\nrounds: 14"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "dependabot[bot]",
            "username": "dependabot[bot]",
            "email": "49699333+dependabot[bot]@users.noreply.github.com"
          },
          "committer": {
            "name": "Zhelezniakou Anton",
            "username": "ZelAnton",
            "email": "github@zelanton.net"
          },
          "id": "e56827e7c1d0bcfb445cda9595a4cc2f42a7f5a5",
          "message": "Update: Bump the python-dependencies group with 4 updates\n\nBumps the python-dependencies group with 4 updates: [maturin](https://github.com/pyo3/maturin), [ruff](https://github.com/astral-sh/ruff), [hypothesis](https://github.com/HypothesisWorks/hypothesis) and [pytest-benchmark](https://github.com/ionelmc/pytest-benchmark).\n\n\nUpdates `maturin` from 1.14.1 to 1.15.0\n- [Release notes](https://github.com/pyo3/maturin/releases)\n- [Changelog](https://github.com/PyO3/maturin/blob/main/Changelog.md)\n- [Commits](https://github.com/pyo3/maturin/compare/v1.14.1...v1.15.0)\n\nUpdates `ruff` from 0.16.4 to 0.16.5\n- [Release notes](https://github.com/astral-sh/ruff/releases)\n- [Changelog](https://github.com/astral-sh/ruff/blob/main/CHANGELOG.md)\n- [Commits](https://github.com/astral-sh/ruff/compare/0.16.4...0.16.5)\n\nUpdates `hypothesis` from 6.165.10 to 6.167.0\n- [Release notes](https://github.com/HypothesisWorks/hypothesis/releases)\n- [Commits](https://github.com/HypothesisWorks/hypothesis/compare/v6.165.10...v6.167.0)\n\nUpdates `pytest-benchmark` from 5.2.3 to 5.3.0\n- [Release notes](https://github.com/ionelmc/pytest-benchmark/releases)\n- [Changelog](https://github.com/ionelmc/pytest-benchmark/blob/master/CHANGELOG.rst)\n- [Commits](https://github.com/ionelmc/pytest-benchmark/compare/v5.2.3...v5.3.0)\n\n---\nupdated-dependencies:\n- dependency-name: maturin\n  dependency-version: 1.15.0\n  dependency-type: direct:development\n  update-type: version-update:semver-minor\n  dependency-group: python-dependencies\n- dependency-name: ruff\n  dependency-version: 0.16.5\n  dependency-type: direct:development\n  update-type: version-update:semver-patch\n  dependency-group: python-dependencies\n- dependency-name: hypothesis\n  dependency-version: 6.167.0\n  dependency-type: direct:development\n  update-type: version-update:semver-minor\n  dependency-group: python-dependencies\n- dependency-name: pytest-benchmark\n  dependency-version: 5.3.0\n  dependency-type: direct:development\n  update-type: version-update:semver-minor\n  dependency-group: python-dependencies\n...\n\nSigned-off-by: dependabot[bot] <support@github.com>",
          "timestamp": "2026-09-02T05:35:51Z",
          "url": "https://github.com/ZelAnton/processkit-py/commit/e56827e7c1d0bcfb445cda9595a4cc2f42a7f5a5"
        },
        "date": 1792744281556,
        "tool": "pytest",
        "benches": [
          {
            "name": "benchmarks/test_aoutput_as_completed.py::test_aoutput_as_completed_throughput",
            "value": 14.062644623941395,
            "unit": "iter/sec",
            "range": "stddev: 0.006079387583400107",
            "extra": "mean: 71.11037978571387 msec\nrounds: 14"
          },
          {
            "name": "benchmarks/test_lifecycle_events.py::test_lifecycle_events_throughput",
            "value": 19.51063980988428,
            "unit": "iter/sec",
            "range": "stddev: 0.004104268403878906",
            "extra": "mean: 51.254085450000986 msec\nrounds: 20"
          },
          {
            "name": "benchmarks/test_output_all.py::test_output_all_concurrency[1]",
            "value": 85.57774881797887,
            "unit": "iter/sec",
            "range": "stddev: 0.0003511558593853743",
            "extra": "mean: 11.68528050588206 msec\nrounds: 85"
          },
          {
            "name": "benchmarks/test_output_all.py::test_output_all_concurrency[10]",
            "value": 23.1109249982748,
            "unit": "iter/sec",
            "range": "stddev: 0.0016275316538525723",
            "extra": "mean: 43.269579217389555 msec\nrounds: 23"
          },
          {
            "name": "benchmarks/test_output_all.py::test_output_all_concurrency[50]",
            "value": 4.590241755428535,
            "unit": "iter/sec",
            "range": "stddev: 0.001373638528076696",
            "extra": "mean: 217.85344939999618 msec\nrounds: 5"
          },
          {
            "name": "benchmarks/test_output_all.py::test_aoutput_all_concurrency[1]",
            "value": 86.09702513806894,
            "unit": "iter/sec",
            "range": "stddev: 0.0003618455189830823",
            "extra": "mean: 11.614803164178511 msec\nrounds: 67"
          },
          {
            "name": "benchmarks/test_output_all.py::test_aoutput_all_concurrency[10]",
            "value": 22.899547858683757,
            "unit": "iter/sec",
            "range": "stddev: 0.0010147583743856479",
            "extra": "mean: 43.66898447825856 msec\nrounds: 23"
          },
          {
            "name": "benchmarks/test_output_all.py::test_aoutput_all_concurrency[50]",
            "value": 4.519859280870903,
            "unit": "iter/sec",
            "range": "stddev: 0.0014286037015870394",
            "extra": "mean: 221.24582599998917 msec\nrounds: 5"
          },
          {
            "name": "benchmarks/test_process_group.py::test_process_group_start_exit",
            "value": 87.54069193225146,
            "unit": "iter/sec",
            "range": "stddev: 0.00035550390206407417",
            "extra": "mean: 11.423259034483175 msec\nrounds: 87"
          },
          {
            "name": "benchmarks/test_pty.py::test_pty_output_relay",
            "value": 56.135148888751985,
            "unit": "iter/sec",
            "range": "stddev: 0.0006826597290087192",
            "extra": "mean: 17.814150666666777 msec\nrounds: 54"
          },
          {
            "name": "benchmarks/test_spawn_capture.py::test_spawn_capture_processkit",
            "value": 87.12165446876546,
            "unit": "iter/sec",
            "range": "stddev: 0.00025484970424384485",
            "extra": "mean: 11.478202590361922 msec\nrounds: 83"
          },
          {
            "name": "benchmarks/test_spawn_capture.py::test_spawn_capture_subprocess",
            "value": 90.00212158523884,
            "unit": "iter/sec",
            "range": "stddev: 0.00026409348585631305",
            "extra": "mean: 11.110849193181787 msec\nrounds: 88"
          },
          {
            "name": "benchmarks/test_spawn_capture.py::test_spawn_capture_asyncio_subprocess",
            "value": 89.20817692196539,
            "unit": "iter/sec",
            "range": "stddev: 0.00021009654153214557",
            "extra": "mean: 11.209734740737357 msec\nrounds: 81"
          },
          {
            "name": "benchmarks/test_streaming_throughput.py::test_stdout_lines_throughput",
            "value": 2.4781457702100904,
            "unit": "iter/sec",
            "range": "stddev: 0.026163478022090632",
            "extra": "mean: 403.5275132000095 msec\nrounds: 5"
          },
          {
            "name": "benchmarks/test_supervisor.py::test_live_supervisor_session_restarts",
            "value": 10.880799266321281,
            "unit": "iter/sec",
            "range": "stddev: 0.0029984987399226657",
            "extra": "mean: 91.90501318182048 msec\nrounds: 11"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "dependabot[bot]",
            "username": "dependabot[bot]",
            "email": "49699333+dependabot[bot]@users.noreply.github.com"
          },
          "committer": {
            "name": "Zhelezniakou Anton",
            "username": "ZelAnton",
            "email": "github@zelanton.net"
          },
          "id": "e56827e7c1d0bcfb445cda9595a4cc2f42a7f5a5",
          "message": "Update: Bump the python-dependencies group with 4 updates\n\nBumps the python-dependencies group with 4 updates: [maturin](https://github.com/pyo3/maturin), [ruff](https://github.com/astral-sh/ruff), [hypothesis](https://github.com/HypothesisWorks/hypothesis) and [pytest-benchmark](https://github.com/ionelmc/pytest-benchmark).\n\n\nUpdates `maturin` from 1.14.1 to 1.15.0\n- [Release notes](https://github.com/pyo3/maturin/releases)\n- [Changelog](https://github.com/PyO3/maturin/blob/main/Changelog.md)\n- [Commits](https://github.com/pyo3/maturin/compare/v1.14.1...v1.15.0)\n\nUpdates `ruff` from 0.16.4 to 0.16.5\n- [Release notes](https://github.com/astral-sh/ruff/releases)\n- [Changelog](https://github.com/astral-sh/ruff/blob/main/CHANGELOG.md)\n- [Commits](https://github.com/astral-sh/ruff/compare/0.16.4...0.16.5)\n\nUpdates `hypothesis` from 6.165.10 to 6.167.0\n- [Release notes](https://github.com/HypothesisWorks/hypothesis/releases)\n- [Commits](https://github.com/HypothesisWorks/hypothesis/compare/v6.165.10...v6.167.0)\n\nUpdates `pytest-benchmark` from 5.2.3 to 5.3.0\n- [Release notes](https://github.com/ionelmc/pytest-benchmark/releases)\n- [Changelog](https://github.com/ionelmc/pytest-benchmark/blob/master/CHANGELOG.rst)\n- [Commits](https://github.com/ionelmc/pytest-benchmark/compare/v5.2.3...v5.3.0)\n\n---\nupdated-dependencies:\n- dependency-name: maturin\n  dependency-version: 1.15.0\n  dependency-type: direct:development\n  update-type: version-update:semver-minor\n  dependency-group: python-dependencies\n- dependency-name: ruff\n  dependency-version: 0.16.5\n  dependency-type: direct:development\n  update-type: version-update:semver-patch\n  dependency-group: python-dependencies\n- dependency-name: hypothesis\n  dependency-version: 6.167.0\n  dependency-type: direct:development\n  update-type: version-update:semver-minor\n  dependency-group: python-dependencies\n- dependency-name: pytest-benchmark\n  dependency-version: 5.3.0\n  dependency-type: direct:development\n  update-type: version-update:semver-minor\n  dependency-group: python-dependencies\n...\n\nSigned-off-by: dependabot[bot] <support@github.com>",
          "timestamp": "2026-09-02T05:35:51Z",
          "url": "https://github.com/ZelAnton/processkit-py/commit/e56827e7c1d0bcfb445cda9595a4cc2f42a7f5a5"
        },
        "date": 1792830310759,
        "tool": "pytest",
        "benches": [
          {
            "name": "benchmarks/test_aoutput_as_completed.py::test_aoutput_as_completed_throughput",
            "value": 14.54673052470439,
            "unit": "iter/sec",
            "range": "stddev: 0.002133356016507947",
            "extra": "mean: 68.74396953334099 msec\nrounds: 15"
          },
          {
            "name": "benchmarks/test_lifecycle_events.py::test_lifecycle_events_throughput",
            "value": 19.908105922404026,
            "unit": "iter/sec",
            "range": "stddev: 0.004901627187516019",
            "extra": "mean: 50.23079563157377 msec\nrounds: 19"
          },
          {
            "name": "benchmarks/test_output_all.py::test_output_all_concurrency[1]",
            "value": 83.99498507940046,
            "unit": "iter/sec",
            "range": "stddev: 0.0002692768034063455",
            "extra": "mean: 11.905472678573606 msec\nrounds: 84"
          },
          {
            "name": "benchmarks/test_output_all.py::test_output_all_concurrency[10]",
            "value": 22.54324029457622,
            "unit": "iter/sec",
            "range": "stddev: 0.0013503684626423372",
            "extra": "mean: 44.35919534782205 msec\nrounds: 23"
          },
          {
            "name": "benchmarks/test_output_all.py::test_output_all_concurrency[50]",
            "value": 4.484222499454469,
            "unit": "iter/sec",
            "range": "stddev: 0.0016531275884300925",
            "extra": "mean: 223.00409939998644 msec\nrounds: 5"
          },
          {
            "name": "benchmarks/test_output_all.py::test_aoutput_all_concurrency[1]",
            "value": 80.27684943592618,
            "unit": "iter/sec",
            "range": "stddev: 0.0002831556359658402",
            "extra": "mean: 12.45689145783132 msec\nrounds: 83"
          },
          {
            "name": "benchmarks/test_output_all.py::test_aoutput_all_concurrency[10]",
            "value": 22.294371741940868,
            "unit": "iter/sec",
            "range": "stddev: 0.0010917535136662731",
            "extra": "mean: 44.85437004348361 msec\nrounds: 23"
          },
          {
            "name": "benchmarks/test_output_all.py::test_aoutput_all_concurrency[50]",
            "value": 4.454190649105823,
            "unit": "iter/sec",
            "range": "stddev: 0.0028429317348091696",
            "extra": "mean: 224.5076779999863 msec\nrounds: 5"
          },
          {
            "name": "benchmarks/test_process_group.py::test_process_group_start_exit",
            "value": 83.77215556982866,
            "unit": "iter/sec",
            "range": "stddev: 0.00028611509047990756",
            "extra": "mean: 11.937140607137005 msec\nrounds: 84"
          },
          {
            "name": "benchmarks/test_pty.py::test_pty_output_relay",
            "value": 53.350648217816136,
            "unit": "iter/sec",
            "range": "stddev: 0.0005543938298014042",
            "extra": "mean: 18.743914711537766 msec\nrounds: 52"
          },
          {
            "name": "benchmarks/test_spawn_capture.py::test_spawn_capture_processkit",
            "value": 81.98589223117065,
            "unit": "iter/sec",
            "range": "stddev: 0.0001847992903035993",
            "extra": "mean: 12.197220433734632 msec\nrounds: 83"
          },
          {
            "name": "benchmarks/test_spawn_capture.py::test_spawn_capture_subprocess",
            "value": 86.60025952281528,
            "unit": "iter/sec",
            "range": "stddev: 0.00026316996608050856",
            "extra": "mean: 11.547309505886005 msec\nrounds: 85"
          },
          {
            "name": "benchmarks/test_spawn_capture.py::test_spawn_capture_asyncio_subprocess",
            "value": 84.56390124772271,
            "unit": "iter/sec",
            "range": "stddev: 0.00021671288032041382",
            "extra": "mean: 11.825376848101953 msec\nrounds: 79"
          },
          {
            "name": "benchmarks/test_streaming_throughput.py::test_stdout_lines_throughput",
            "value": 2.6121406736742765,
            "unit": "iter/sec",
            "range": "stddev: 0.037747705437076604",
            "extra": "mean: 382.8277741999955 msec\nrounds: 5"
          },
          {
            "name": "benchmarks/test_supervisor.py::test_live_supervisor_session_restarts",
            "value": 10.242052655731447,
            "unit": "iter/sec",
            "range": "stddev: 0.0006509394651030061",
            "extra": "mean: 97.63667827272891 msec\nrounds: 11"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "dependabot[bot]",
            "username": "dependabot[bot]",
            "email": "49699333+dependabot[bot]@users.noreply.github.com"
          },
          "committer": {
            "name": "Zhelezniakou Anton",
            "username": "ZelAnton",
            "email": "github@zelanton.net"
          },
          "id": "e56827e7c1d0bcfb445cda9595a4cc2f42a7f5a5",
          "message": "Update: Bump the python-dependencies group with 4 updates\n\nBumps the python-dependencies group with 4 updates: [maturin](https://github.com/pyo3/maturin), [ruff](https://github.com/astral-sh/ruff), [hypothesis](https://github.com/HypothesisWorks/hypothesis) and [pytest-benchmark](https://github.com/ionelmc/pytest-benchmark).\n\n\nUpdates `maturin` from 1.14.1 to 1.15.0\n- [Release notes](https://github.com/pyo3/maturin/releases)\n- [Changelog](https://github.com/PyO3/maturin/blob/main/Changelog.md)\n- [Commits](https://github.com/pyo3/maturin/compare/v1.14.1...v1.15.0)\n\nUpdates `ruff` from 0.16.4 to 0.16.5\n- [Release notes](https://github.com/astral-sh/ruff/releases)\n- [Changelog](https://github.com/astral-sh/ruff/blob/main/CHANGELOG.md)\n- [Commits](https://github.com/astral-sh/ruff/compare/0.16.4...0.16.5)\n\nUpdates `hypothesis` from 6.165.10 to 6.167.0\n- [Release notes](https://github.com/HypothesisWorks/hypothesis/releases)\n- [Commits](https://github.com/HypothesisWorks/hypothesis/compare/v6.165.10...v6.167.0)\n\nUpdates `pytest-benchmark` from 5.2.3 to 5.3.0\n- [Release notes](https://github.com/ionelmc/pytest-benchmark/releases)\n- [Changelog](https://github.com/ionelmc/pytest-benchmark/blob/master/CHANGELOG.rst)\n- [Commits](https://github.com/ionelmc/pytest-benchmark/compare/v5.2.3...v5.3.0)\n\n---\nupdated-dependencies:\n- dependency-name: maturin\n  dependency-version: 1.15.0\n  dependency-type: direct:development\n  update-type: version-update:semver-minor\n  dependency-group: python-dependencies\n- dependency-name: ruff\n  dependency-version: 0.16.5\n  dependency-type: direct:development\n  update-type: version-update:semver-patch\n  dependency-group: python-dependencies\n- dependency-name: hypothesis\n  dependency-version: 6.167.0\n  dependency-type: direct:development\n  update-type: version-update:semver-minor\n  dependency-group: python-dependencies\n- dependency-name: pytest-benchmark\n  dependency-version: 5.3.0\n  dependency-type: direct:development\n  update-type: version-update:semver-minor\n  dependency-group: python-dependencies\n...\n\nSigned-off-by: dependabot[bot] <support@github.com>",
          "timestamp": "2026-09-02T05:35:51Z",
          "url": "https://github.com/ZelAnton/processkit-py/commit/e56827e7c1d0bcfb445cda9595a4cc2f42a7f5a5"
        },
        "date": 1792916636103,
        "tool": "pytest",
        "benches": [
          {
            "name": "benchmarks/test_aoutput_as_completed.py::test_aoutput_as_completed_throughput",
            "value": 14.410203830748763,
            "unit": "iter/sec",
            "range": "stddev: 0.005582616427316488",
            "extra": "mean: 69.39527099999664 msec\nrounds: 14"
          },
          {
            "name": "benchmarks/test_lifecycle_events.py::test_lifecycle_events_throughput",
            "value": 19.47103490551159,
            "unit": "iter/sec",
            "range": "stddev: 0.004147880649015273",
            "extra": "mean: 51.358338416667 msec\nrounds: 24"
          },
          {
            "name": "benchmarks/test_output_all.py::test_output_all_concurrency[1]",
            "value": 88.28843771827913,
            "unit": "iter/sec",
            "range": "stddev: 0.0002493723941190276",
            "extra": "mean: 11.326511441859632 msec\nrounds: 86"
          },
          {
            "name": "benchmarks/test_output_all.py::test_output_all_concurrency[10]",
            "value": 22.842113643025222,
            "unit": "iter/sec",
            "range": "stddev: 0.0012348131381872544",
            "extra": "mean: 43.77878578260849 msec\nrounds: 23"
          },
          {
            "name": "benchmarks/test_output_all.py::test_output_all_concurrency[50]",
            "value": 4.550565620790336,
            "unit": "iter/sec",
            "range": "stddev: 0.0014797704808148938",
            "extra": "mean: 219.75290180000115 msec\nrounds: 5"
          },
          {
            "name": "benchmarks/test_output_all.py::test_aoutput_all_concurrency[1]",
            "value": 86.47483497629543,
            "unit": "iter/sec",
            "range": "stddev: 0.0004379409178989229",
            "extra": "mean: 11.564057916665826 msec\nrounds: 84"
          },
          {
            "name": "benchmarks/test_output_all.py::test_aoutput_all_concurrency[10]",
            "value": 22.755037351918883,
            "unit": "iter/sec",
            "range": "stddev: 0.0010403083163935752",
            "extra": "mean: 43.94631327272562 msec\nrounds: 22"
          },
          {
            "name": "benchmarks/test_output_all.py::test_aoutput_all_concurrency[50]",
            "value": 4.570104141668666,
            "unit": "iter/sec",
            "range": "stddev: 0.0024059453155074366",
            "extra": "mean: 218.8133943999958 msec\nrounds: 5"
          },
          {
            "name": "benchmarks/test_process_group.py::test_process_group_start_exit",
            "value": 88.6450049011585,
            "unit": "iter/sec",
            "range": "stddev: 0.00030088683119893487",
            "extra": "mean: 11.280951488637474 msec\nrounds: 88"
          },
          {
            "name": "benchmarks/test_pty.py::test_pty_output_relay",
            "value": 56.72806310619989,
            "unit": "iter/sec",
            "range": "stddev: 0.0005856275312605896",
            "extra": "mean: 17.62795951851754 msec\nrounds: 54"
          },
          {
            "name": "benchmarks/test_spawn_capture.py::test_spawn_capture_processkit",
            "value": 86.81584752645041,
            "unit": "iter/sec",
            "range": "stddev: 0.00032452772081466676",
            "extra": "mean: 11.518634310346707 msec\nrounds: 87"
          },
          {
            "name": "benchmarks/test_spawn_capture.py::test_spawn_capture_subprocess",
            "value": 88.66390770396994,
            "unit": "iter/sec",
            "range": "stddev: 0.00042516798878292116",
            "extra": "mean: 11.278546433333265 msec\nrounds: 90"
          },
          {
            "name": "benchmarks/test_spawn_capture.py::test_spawn_capture_asyncio_subprocess",
            "value": 87.85021207517902,
            "unit": "iter/sec",
            "range": "stddev: 0.00027233439045689495",
            "extra": "mean: 11.383011792211002 msec\nrounds: 77"
          },
          {
            "name": "benchmarks/test_streaming_throughput.py::test_stdout_lines_throughput",
            "value": 2.439729312540286,
            "unit": "iter/sec",
            "range": "stddev: 0.025713255889520125",
            "extra": "mean: 409.88153679999186 msec\nrounds: 5"
          },
          {
            "name": "benchmarks/test_supervisor.py::test_live_supervisor_session_restarts",
            "value": 10.751388904003873,
            "unit": "iter/sec",
            "range": "stddev: 0.0020657657936461868",
            "extra": "mean: 93.0112387272676 msec\nrounds: 11"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "dependabot[bot]",
            "username": "dependabot[bot]",
            "email": "49699333+dependabot[bot]@users.noreply.github.com"
          },
          "committer": {
            "name": "Zhelezniakou Anton",
            "username": "ZelAnton",
            "email": "github@zelanton.net"
          },
          "id": "e56827e7c1d0bcfb445cda9595a4cc2f42a7f5a5",
          "message": "Update: Bump the python-dependencies group with 4 updates\n\nBumps the python-dependencies group with 4 updates: [maturin](https://github.com/pyo3/maturin), [ruff](https://github.com/astral-sh/ruff), [hypothesis](https://github.com/HypothesisWorks/hypothesis) and [pytest-benchmark](https://github.com/ionelmc/pytest-benchmark).\n\n\nUpdates `maturin` from 1.14.1 to 1.15.0\n- [Release notes](https://github.com/pyo3/maturin/releases)\n- [Changelog](https://github.com/PyO3/maturin/blob/main/Changelog.md)\n- [Commits](https://github.com/pyo3/maturin/compare/v1.14.1...v1.15.0)\n\nUpdates `ruff` from 0.16.4 to 0.16.5\n- [Release notes](https://github.com/astral-sh/ruff/releases)\n- [Changelog](https://github.com/astral-sh/ruff/blob/main/CHANGELOG.md)\n- [Commits](https://github.com/astral-sh/ruff/compare/0.16.4...0.16.5)\n\nUpdates `hypothesis` from 6.165.10 to 6.167.0\n- [Release notes](https://github.com/HypothesisWorks/hypothesis/releases)\n- [Commits](https://github.com/HypothesisWorks/hypothesis/compare/v6.165.10...v6.167.0)\n\nUpdates `pytest-benchmark` from 5.2.3 to 5.3.0\n- [Release notes](https://github.com/ionelmc/pytest-benchmark/releases)\n- [Changelog](https://github.com/ionelmc/pytest-benchmark/blob/master/CHANGELOG.rst)\n- [Commits](https://github.com/ionelmc/pytest-benchmark/compare/v5.2.3...v5.3.0)\n\n---\nupdated-dependencies:\n- dependency-name: maturin\n  dependency-version: 1.15.0\n  dependency-type: direct:development\n  update-type: version-update:semver-minor\n  dependency-group: python-dependencies\n- dependency-name: ruff\n  dependency-version: 0.16.5\n  dependency-type: direct:development\n  update-type: version-update:semver-patch\n  dependency-group: python-dependencies\n- dependency-name: hypothesis\n  dependency-version: 6.167.0\n  dependency-type: direct:development\n  update-type: version-update:semver-minor\n  dependency-group: python-dependencies\n- dependency-name: pytest-benchmark\n  dependency-version: 5.3.0\n  dependency-type: direct:development\n  update-type: version-update:semver-minor\n  dependency-group: python-dependencies\n...\n\nSigned-off-by: dependabot[bot] <support@github.com>",
          "timestamp": "2026-09-02T05:35:51Z",
          "url": "https://github.com/ZelAnton/processkit-py/commit/e56827e7c1d0bcfb445cda9595a4cc2f42a7f5a5"
        },
        "date": 1793004758143,
        "tool": "pytest",
        "benches": [
          {
            "name": "benchmarks/test_aoutput_as_completed.py::test_aoutput_as_completed_throughput",
            "value": 14.51337593847689,
            "unit": "iter/sec",
            "range": "stddev: 0.005148443051704458",
            "extra": "mean: 68.90195666666823 msec\nrounds: 15"
          },
          {
            "name": "benchmarks/test_lifecycle_events.py::test_lifecycle_events_throughput",
            "value": 20.45513731092544,
            "unit": "iter/sec",
            "range": "stddev: 0.004824305048789901",
            "extra": "mean: 48.887474320002866 msec\nrounds: 25"
          },
          {
            "name": "benchmarks/test_output_all.py::test_output_all_concurrency[1]",
            "value": 87.30908660099374,
            "unit": "iter/sec",
            "range": "stddev: 0.00026465234940321647",
            "extra": "mean: 11.453561581396938 msec\nrounds: 86"
          },
          {
            "name": "benchmarks/test_output_all.py::test_output_all_concurrency[10]",
            "value": 22.77290230699423,
            "unit": "iter/sec",
            "range": "stddev: 0.0012629950937845503",
            "extra": "mean: 43.911838136365716 msec\nrounds: 22"
          },
          {
            "name": "benchmarks/test_output_all.py::test_output_all_concurrency[50]",
            "value": 4.5433380396894645,
            "unit": "iter/sec",
            "range": "stddev: 0.0018440221448713361",
            "extra": "mean: 220.10248659999547 msec\nrounds: 5"
          },
          {
            "name": "benchmarks/test_output_all.py::test_aoutput_all_concurrency[1]",
            "value": 83.37815629472381,
            "unit": "iter/sec",
            "range": "stddev: 0.0005685410491116358",
            "extra": "mean: 11.993548963414538 msec\nrounds: 82"
          },
          {
            "name": "benchmarks/test_output_all.py::test_aoutput_all_concurrency[10]",
            "value": 23.19376301242287,
            "unit": "iter/sec",
            "range": "stddev: 0.001199879505735589",
            "extra": "mean: 43.11503913635694 msec\nrounds: 22"
          },
          {
            "name": "benchmarks/test_output_all.py::test_aoutput_all_concurrency[50]",
            "value": 4.56988488416111,
            "unit": "iter/sec",
            "range": "stddev: 0.0019629349964723417",
            "extra": "mean: 218.82389279999757 msec\nrounds: 5"
          },
          {
            "name": "benchmarks/test_process_group.py::test_process_group_start_exit",
            "value": 86.7943455610378,
            "unit": "iter/sec",
            "range": "stddev: 0.0003243353403687365",
            "extra": "mean: 11.521487874999343 msec\nrounds: 88"
          },
          {
            "name": "benchmarks/test_pty.py::test_pty_output_relay",
            "value": 52.68619352747113,
            "unit": "iter/sec",
            "range": "stddev: 0.0006299632108056456",
            "extra": "mean: 18.980304574073845 msec\nrounds: 54"
          },
          {
            "name": "benchmarks/test_spawn_capture.py::test_spawn_capture_processkit",
            "value": 84.2142625923667,
            "unit": "iter/sec",
            "range": "stddev: 0.0003535403484614211",
            "extra": "mean: 11.874473149998721 msec\nrounds: 80"
          },
          {
            "name": "benchmarks/test_spawn_capture.py::test_spawn_capture_subprocess",
            "value": 86.72408282751587,
            "unit": "iter/sec",
            "range": "stddev: 0.0003554570840789426",
            "extra": "mean: 11.530822435895734 msec\nrounds: 78"
          },
          {
            "name": "benchmarks/test_spawn_capture.py::test_spawn_capture_asyncio_subprocess",
            "value": 84.52655660797646,
            "unit": "iter/sec",
            "range": "stddev: 0.00034283778273468677",
            "extra": "mean: 11.830601412498964 msec\nrounds: 80"
          },
          {
            "name": "benchmarks/test_streaming_throughput.py::test_stdout_lines_throughput",
            "value": 2.472265940207353,
            "unit": "iter/sec",
            "range": "stddev: 0.02367100286770154",
            "extra": "mean: 404.48722919999796 msec\nrounds: 5"
          },
          {
            "name": "benchmarks/test_supervisor.py::test_live_supervisor_session_restarts",
            "value": 10.755558728684422,
            "unit": "iter/sec",
            "range": "stddev: 0.0018191053868819606",
            "extra": "mean: 92.97517918181794 msec\nrounds: 11"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "dependabot[bot]",
            "username": "dependabot[bot]",
            "email": "49699333+dependabot[bot]@users.noreply.github.com"
          },
          "committer": {
            "name": "Zhelezniakou Anton",
            "username": "ZelAnton",
            "email": "github@zelanton.net"
          },
          "id": "e56827e7c1d0bcfb445cda9595a4cc2f42a7f5a5",
          "message": "Update: Bump the python-dependencies group with 4 updates\n\nBumps the python-dependencies group with 4 updates: [maturin](https://github.com/pyo3/maturin), [ruff](https://github.com/astral-sh/ruff), [hypothesis](https://github.com/HypothesisWorks/hypothesis) and [pytest-benchmark](https://github.com/ionelmc/pytest-benchmark).\n\n\nUpdates `maturin` from 1.14.1 to 1.15.0\n- [Release notes](https://github.com/pyo3/maturin/releases)\n- [Changelog](https://github.com/PyO3/maturin/blob/main/Changelog.md)\n- [Commits](https://github.com/pyo3/maturin/compare/v1.14.1...v1.15.0)\n\nUpdates `ruff` from 0.16.4 to 0.16.5\n- [Release notes](https://github.com/astral-sh/ruff/releases)\n- [Changelog](https://github.com/astral-sh/ruff/blob/main/CHANGELOG.md)\n- [Commits](https://github.com/astral-sh/ruff/compare/0.16.4...0.16.5)\n\nUpdates `hypothesis` from 6.165.10 to 6.167.0\n- [Release notes](https://github.com/HypothesisWorks/hypothesis/releases)\n- [Commits](https://github.com/HypothesisWorks/hypothesis/compare/v6.165.10...v6.167.0)\n\nUpdates `pytest-benchmark` from 5.2.3 to 5.3.0\n- [Release notes](https://github.com/ionelmc/pytest-benchmark/releases)\n- [Changelog](https://github.com/ionelmc/pytest-benchmark/blob/master/CHANGELOG.rst)\n- [Commits](https://github.com/ionelmc/pytest-benchmark/compare/v5.2.3...v5.3.0)\n\n---\nupdated-dependencies:\n- dependency-name: maturin\n  dependency-version: 1.15.0\n  dependency-type: direct:development\n  update-type: version-update:semver-minor\n  dependency-group: python-dependencies\n- dependency-name: ruff\n  dependency-version: 0.16.5\n  dependency-type: direct:development\n  update-type: version-update:semver-patch\n  dependency-group: python-dependencies\n- dependency-name: hypothesis\n  dependency-version: 6.167.0\n  dependency-type: direct:development\n  update-type: version-update:semver-minor\n  dependency-group: python-dependencies\n- dependency-name: pytest-benchmark\n  dependency-version: 5.3.0\n  dependency-type: direct:development\n  update-type: version-update:semver-minor\n  dependency-group: python-dependencies\n...\n\nSigned-off-by: dependabot[bot] <support@github.com>",
          "timestamp": "2026-09-02T05:35:51Z",
          "url": "https://github.com/ZelAnton/processkit-py/commit/e56827e7c1d0bcfb445cda9595a4cc2f42a7f5a5"
        },
        "date": 1793091987574,
        "tool": "pytest",
        "benches": [
          {
            "name": "benchmarks/test_aoutput_as_completed.py::test_aoutput_as_completed_throughput",
            "value": 15.279374236120765,
            "unit": "iter/sec",
            "range": "stddev: 0.00243646340247282",
            "extra": "mean: 65.44770646666791 msec\nrounds: 15"
          },
          {
            "name": "benchmarks/test_lifecycle_events.py::test_lifecycle_events_throughput",
            "value": 19.26461853628854,
            "unit": "iter/sec",
            "range": "stddev: 0.004813141033873001",
            "extra": "mean: 51.908632300001756 msec\nrounds: 20"
          },
          {
            "name": "benchmarks/test_output_all.py::test_output_all_concurrency[1]",
            "value": 87.07717469257685,
            "unit": "iter/sec",
            "range": "stddev: 0.0004495033451376356",
            "extra": "mean: 11.484065755813367 msec\nrounds: 86"
          },
          {
            "name": "benchmarks/test_output_all.py::test_output_all_concurrency[10]",
            "value": 23.45488038703782,
            "unit": "iter/sec",
            "range": "stddev: 0.0015371859433255294",
            "extra": "mean: 42.63505008333546 msec\nrounds: 24"
          },
          {
            "name": "benchmarks/test_output_all.py::test_output_all_concurrency[50]",
            "value": 4.540797520030105,
            "unit": "iter/sec",
            "range": "stddev: 0.003637864182848825",
            "extra": "mean: 220.2256311999946 msec\nrounds: 5"
          },
          {
            "name": "benchmarks/test_output_all.py::test_aoutput_all_concurrency[1]",
            "value": 86.11619135962144,
            "unit": "iter/sec",
            "range": "stddev: 0.0007280513775843049",
            "extra": "mean: 11.612218146341348 msec\nrounds: 82"
          },
          {
            "name": "benchmarks/test_output_all.py::test_aoutput_all_concurrency[10]",
            "value": 22.99371763443126,
            "unit": "iter/sec",
            "range": "stddev: 0.0013862653898299403",
            "extra": "mean: 43.49014004166859 msec\nrounds: 24"
          },
          {
            "name": "benchmarks/test_output_all.py::test_aoutput_all_concurrency[50]",
            "value": 4.510238891306682,
            "unit": "iter/sec",
            "range": "stddev: 0.001584447607883656",
            "extra": "mean: 221.71774579999806 msec\nrounds: 5"
          },
          {
            "name": "benchmarks/test_process_group.py::test_process_group_start_exit",
            "value": 87.73817039942486,
            "unit": "iter/sec",
            "range": "stddev: 0.00024779876025078027",
            "extra": "mean: 11.397547902441275 msec\nrounds: 82"
          },
          {
            "name": "benchmarks/test_pty.py::test_pty_output_relay",
            "value": 56.33403147341195,
            "unit": "iter/sec",
            "range": "stddev: 0.0005018934738306954",
            "extra": "mean: 17.751259298244463 msec\nrounds: 57"
          },
          {
            "name": "benchmarks/test_spawn_capture.py::test_spawn_capture_processkit",
            "value": 83.30648610405721,
            "unit": "iter/sec",
            "range": "stddev: 0.0004879601477258453",
            "extra": "mean: 12.003867246914137 msec\nrounds: 81"
          },
          {
            "name": "benchmarks/test_spawn_capture.py::test_spawn_capture_subprocess",
            "value": 84.20146139041036,
            "unit": "iter/sec",
            "range": "stddev: 0.0003633220217549806",
            "extra": "mean: 11.876278433736177 msec\nrounds: 83"
          },
          {
            "name": "benchmarks/test_spawn_capture.py::test_spawn_capture_asyncio_subprocess",
            "value": 84.95472528051681,
            "unit": "iter/sec",
            "range": "stddev: 0.0004368747927240451",
            "extra": "mean: 11.770975619049363 msec\nrounds: 84"
          },
          {
            "name": "benchmarks/test_streaming_throughput.py::test_stdout_lines_throughput",
            "value": 2.555434454425335,
            "unit": "iter/sec",
            "range": "stddev: 0.05176939786334681",
            "extra": "mean: 391.3228916000037 msec\nrounds: 5"
          },
          {
            "name": "benchmarks/test_supervisor.py::test_live_supervisor_session_restarts",
            "value": 10.669605062967833,
            "unit": "iter/sec",
            "range": "stddev: 0.0024929653515889097",
            "extra": "mean: 93.72418136363918 msec\nrounds: 11"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "dependabot[bot]",
            "username": "dependabot[bot]",
            "email": "49699333+dependabot[bot]@users.noreply.github.com"
          },
          "committer": {
            "name": "Zhelezniakou Anton",
            "username": "ZelAnton",
            "email": "github@zelanton.net"
          },
          "id": "e56827e7c1d0bcfb445cda9595a4cc2f42a7f5a5",
          "message": "Update: Bump the python-dependencies group with 4 updates\n\nBumps the python-dependencies group with 4 updates: [maturin](https://github.com/pyo3/maturin), [ruff](https://github.com/astral-sh/ruff), [hypothesis](https://github.com/HypothesisWorks/hypothesis) and [pytest-benchmark](https://github.com/ionelmc/pytest-benchmark).\n\n\nUpdates `maturin` from 1.14.1 to 1.15.0\n- [Release notes](https://github.com/pyo3/maturin/releases)\n- [Changelog](https://github.com/PyO3/maturin/blob/main/Changelog.md)\n- [Commits](https://github.com/pyo3/maturin/compare/v1.14.1...v1.15.0)\n\nUpdates `ruff` from 0.16.4 to 0.16.5\n- [Release notes](https://github.com/astral-sh/ruff/releases)\n- [Changelog](https://github.com/astral-sh/ruff/blob/main/CHANGELOG.md)\n- [Commits](https://github.com/astral-sh/ruff/compare/0.16.4...0.16.5)\n\nUpdates `hypothesis` from 6.165.10 to 6.167.0\n- [Release notes](https://github.com/HypothesisWorks/hypothesis/releases)\n- [Commits](https://github.com/HypothesisWorks/hypothesis/compare/v6.165.10...v6.167.0)\n\nUpdates `pytest-benchmark` from 5.2.3 to 5.3.0\n- [Release notes](https://github.com/ionelmc/pytest-benchmark/releases)\n- [Changelog](https://github.com/ionelmc/pytest-benchmark/blob/master/CHANGELOG.rst)\n- [Commits](https://github.com/ionelmc/pytest-benchmark/compare/v5.2.3...v5.3.0)\n\n---\nupdated-dependencies:\n- dependency-name: maturin\n  dependency-version: 1.15.0\n  dependency-type: direct:development\n  update-type: version-update:semver-minor\n  dependency-group: python-dependencies\n- dependency-name: ruff\n  dependency-version: 0.16.5\n  dependency-type: direct:development\n  update-type: version-update:semver-patch\n  dependency-group: python-dependencies\n- dependency-name: hypothesis\n  dependency-version: 6.167.0\n  dependency-type: direct:development\n  update-type: version-update:semver-minor\n  dependency-group: python-dependencies\n- dependency-name: pytest-benchmark\n  dependency-version: 5.3.0\n  dependency-type: direct:development\n  update-type: version-update:semver-minor\n  dependency-group: python-dependencies\n...\n\nSigned-off-by: dependabot[bot] <support@github.com>",
          "timestamp": "2026-09-02T05:35:51Z",
          "url": "https://github.com/ZelAnton/processkit-py/commit/e56827e7c1d0bcfb445cda9595a4cc2f42a7f5a5"
        },
        "date": 1793180288417,
        "tool": "pytest",
        "benches": [
          {
            "name": "benchmarks/test_aoutput_as_completed.py::test_aoutput_as_completed_throughput",
            "value": 15.242984699811524,
            "unit": "iter/sec",
            "range": "stddev: 0.005308789217792089",
            "extra": "mean: 65.60394959999958 msec\nrounds: 15"
          },
          {
            "name": "benchmarks/test_lifecycle_events.py::test_lifecycle_events_throughput",
            "value": 25.853614122209493,
            "unit": "iter/sec",
            "range": "stddev: 0.002522921247144397",
            "extra": "mean: 38.679311730770834 msec\nrounds: 26"
          },
          {
            "name": "benchmarks/test_output_all.py::test_output_all_concurrency[1]",
            "value": 93.12794447842431,
            "unit": "iter/sec",
            "range": "stddev: 0.00043980260621031387",
            "extra": "mean: 10.73791551612822 msec\nrounds: 93"
          },
          {
            "name": "benchmarks/test_output_all.py::test_output_all_concurrency[10]",
            "value": 24.059497752113792,
            "unit": "iter/sec",
            "range": "stddev: 0.001277064910035111",
            "extra": "mean: 41.5636274000002 msec\nrounds: 25"
          },
          {
            "name": "benchmarks/test_output_all.py::test_output_all_concurrency[50]",
            "value": 4.781357935240671,
            "unit": "iter/sec",
            "range": "stddev: 0.008648462662284471",
            "extra": "mean: 209.1456053999991 msec\nrounds: 5"
          },
          {
            "name": "benchmarks/test_output_all.py::test_aoutput_all_concurrency[1]",
            "value": 90.22425527364548,
            "unit": "iter/sec",
            "range": "stddev: 0.00029854257838843497",
            "extra": "mean: 11.083494088890532 msec\nrounds: 90"
          },
          {
            "name": "benchmarks/test_output_all.py::test_aoutput_all_concurrency[10]",
            "value": 24.310558043755723,
            "unit": "iter/sec",
            "range": "stddev: 0.0008712692644966703",
            "extra": "mean: 41.13439099999823 msec\nrounds: 25"
          },
          {
            "name": "benchmarks/test_output_all.py::test_aoutput_all_concurrency[50]",
            "value": 4.937292767751328,
            "unit": "iter/sec",
            "range": "stddev: 0.0007616363748584273",
            "extra": "mean: 202.54014639999696 msec\nrounds: 5"
          },
          {
            "name": "benchmarks/test_process_group.py::test_process_group_start_exit",
            "value": 92.76165464483599,
            "unit": "iter/sec",
            "range": "stddev: 0.0003987028274615932",
            "extra": "mean: 10.780316541665632 msec\nrounds: 96"
          },
          {
            "name": "benchmarks/test_pty.py::test_pty_output_relay",
            "value": 61.782137130867916,
            "unit": "iter/sec",
            "range": "stddev: 0.00036832133325952855",
            "extra": "mean: 16.185908199999364 msec\nrounds: 55"
          },
          {
            "name": "benchmarks/test_spawn_capture.py::test_spawn_capture_processkit",
            "value": 91.87848000787368,
            "unit": "iter/sec",
            "range": "stddev: 0.00043780461384916304",
            "extra": "mean: 10.883941483515 msec\nrounds: 91"
          },
          {
            "name": "benchmarks/test_spawn_capture.py::test_spawn_capture_subprocess",
            "value": 93.05780123892278,
            "unit": "iter/sec",
            "range": "stddev: 0.0011198556499777892",
            "extra": "mean: 10.746009326316807 msec\nrounds: 95"
          },
          {
            "name": "benchmarks/test_spawn_capture.py::test_spawn_capture_asyncio_subprocess",
            "value": 92.42589517213607,
            "unit": "iter/sec",
            "range": "stddev: 0.00027173237751645295",
            "extra": "mean: 10.819478655171014 msec\nrounds: 87"
          },
          {
            "name": "benchmarks/test_streaming_throughput.py::test_stdout_lines_throughput",
            "value": 3.33392515839184,
            "unit": "iter/sec",
            "range": "stddev: 0.011590192909335507",
            "extra": "mean: 299.94674519999194 msec\nrounds: 5"
          },
          {
            "name": "benchmarks/test_supervisor.py::test_live_supervisor_session_restarts",
            "value": 11.26765835374825,
            "unit": "iter/sec",
            "range": "stddev: 0.0008890486638484501",
            "extra": "mean: 88.74958474999772 msec\nrounds: 12"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "dependabot[bot]",
            "username": "dependabot[bot]",
            "email": "49699333+dependabot[bot]@users.noreply.github.com"
          },
          "committer": {
            "name": "Zhelezniakou Anton",
            "username": "ZelAnton",
            "email": "github@zelanton.net"
          },
          "id": "e56827e7c1d0bcfb445cda9595a4cc2f42a7f5a5",
          "message": "Update: Bump the python-dependencies group with 4 updates\n\nBumps the python-dependencies group with 4 updates: [maturin](https://github.com/pyo3/maturin), [ruff](https://github.com/astral-sh/ruff), [hypothesis](https://github.com/HypothesisWorks/hypothesis) and [pytest-benchmark](https://github.com/ionelmc/pytest-benchmark).\n\n\nUpdates `maturin` from 1.14.1 to 1.15.0\n- [Release notes](https://github.com/pyo3/maturin/releases)\n- [Changelog](https://github.com/PyO3/maturin/blob/main/Changelog.md)\n- [Commits](https://github.com/pyo3/maturin/compare/v1.14.1...v1.15.0)\n\nUpdates `ruff` from 0.16.4 to 0.16.5\n- [Release notes](https://github.com/astral-sh/ruff/releases)\n- [Changelog](https://github.com/astral-sh/ruff/blob/main/CHANGELOG.md)\n- [Commits](https://github.com/astral-sh/ruff/compare/0.16.4...0.16.5)\n\nUpdates `hypothesis` from 6.165.10 to 6.167.0\n- [Release notes](https://github.com/HypothesisWorks/hypothesis/releases)\n- [Commits](https://github.com/HypothesisWorks/hypothesis/compare/v6.165.10...v6.167.0)\n\nUpdates `pytest-benchmark` from 5.2.3 to 5.3.0\n- [Release notes](https://github.com/ionelmc/pytest-benchmark/releases)\n- [Changelog](https://github.com/ionelmc/pytest-benchmark/blob/master/CHANGELOG.rst)\n- [Commits](https://github.com/ionelmc/pytest-benchmark/compare/v5.2.3...v5.3.0)\n\n---\nupdated-dependencies:\n- dependency-name: maturin\n  dependency-version: 1.15.0\n  dependency-type: direct:development\n  update-type: version-update:semver-minor\n  dependency-group: python-dependencies\n- dependency-name: ruff\n  dependency-version: 0.16.5\n  dependency-type: direct:development\n  update-type: version-update:semver-patch\n  dependency-group: python-dependencies\n- dependency-name: hypothesis\n  dependency-version: 6.167.0\n  dependency-type: direct:development\n  update-type: version-update:semver-minor\n  dependency-group: python-dependencies\n- dependency-name: pytest-benchmark\n  dependency-version: 5.3.0\n  dependency-type: direct:development\n  update-type: version-update:semver-minor\n  dependency-group: python-dependencies\n...\n\nSigned-off-by: dependabot[bot] <support@github.com>",
          "timestamp": "2026-09-02T05:35:51Z",
          "url": "https://github.com/ZelAnton/processkit-py/commit/e56827e7c1d0bcfb445cda9595a4cc2f42a7f5a5"
        },
        "date": 1793267768713,
        "tool": "pytest",
        "benches": [
          {
            "name": "benchmarks/test_aoutput_as_completed.py::test_aoutput_as_completed_throughput",
            "value": 23.8422693894661,
            "unit": "iter/sec",
            "range": "stddev: 0.0033698764335928833",
            "extra": "mean: 41.942316130435806 msec\nrounds: 23"
          },
          {
            "name": "benchmarks/test_lifecycle_events.py::test_lifecycle_events_throughput",
            "value": 45.644796941150176,
            "unit": "iter/sec",
            "range": "stddev: 0.0006755933060640898",
            "extra": "mean: 21.908302085105117 msec\nrounds: 47"
          },
          {
            "name": "benchmarks/test_output_all.py::test_output_all_concurrency[1]",
            "value": 138.90171089768805,
            "unit": "iter/sec",
            "range": "stddev: 0.00012496912696869915",
            "extra": "mean: 7.199335368421617 msec\nrounds: 133"
          },
          {
            "name": "benchmarks/test_output_all.py::test_output_all_concurrency[10]",
            "value": 37.33563732381225,
            "unit": "iter/sec",
            "range": "stddev: 0.0010484853767866956",
            "extra": "mean: 26.784061333331284 msec\nrounds: 39"
          },
          {
            "name": "benchmarks/test_output_all.py::test_output_all_concurrency[50]",
            "value": 7.404156619299412,
            "unit": "iter/sec",
            "range": "stddev: 0.0036627709725166615",
            "extra": "mean: 135.05927162499987 msec\nrounds: 8"
          },
          {
            "name": "benchmarks/test_output_all.py::test_aoutput_all_concurrency[1]",
            "value": 134.4272778187263,
            "unit": "iter/sec",
            "range": "stddev: 0.00018920031499512476",
            "extra": "mean: 7.438966378151977 msec\nrounds: 119"
          },
          {
            "name": "benchmarks/test_output_all.py::test_aoutput_all_concurrency[10]",
            "value": 37.33896404911371,
            "unit": "iter/sec",
            "range": "stddev: 0.0007988544188893556",
            "extra": "mean: 26.781674999998728 msec\nrounds: 40"
          },
          {
            "name": "benchmarks/test_output_all.py::test_aoutput_all_concurrency[50]",
            "value": 7.559490439998196,
            "unit": "iter/sec",
            "range": "stddev: 0.002794601498546442",
            "extra": "mean: 132.28404849999896 msec\nrounds: 8"
          },
          {
            "name": "benchmarks/test_process_group.py::test_process_group_start_exit",
            "value": 134.06566211128947,
            "unit": "iter/sec",
            "range": "stddev: 0.00024366851725199828",
            "extra": "mean: 7.459031524193633 msec\nrounds: 124"
          },
          {
            "name": "benchmarks/test_pty.py::test_pty_output_relay",
            "value": 83.5837820047457,
            "unit": "iter/sec",
            "range": "stddev: 0.0004749140010714309",
            "extra": "mean: 11.964043454545072 msec\nrounds: 77"
          },
          {
            "name": "benchmarks/test_spawn_capture.py::test_spawn_capture_processkit",
            "value": 133.09904249668475,
            "unit": "iter/sec",
            "range": "stddev: 0.0010418565705781705",
            "extra": "mean: 7.513202057970539 msec\nrounds: 138"
          },
          {
            "name": "benchmarks/test_spawn_capture.py::test_spawn_capture_subprocess",
            "value": 137.11767886221398,
            "unit": "iter/sec",
            "range": "stddev: 0.00017165108779084503",
            "extra": "mean: 7.293005601450373 msec\nrounds: 138"
          },
          {
            "name": "benchmarks/test_spawn_capture.py::test_spawn_capture_asyncio_subprocess",
            "value": 135.50818381244736,
            "unit": "iter/sec",
            "range": "stddev: 0.00017245297598549036",
            "extra": "mean: 7.379628092308202 msec\nrounds: 130"
          },
          {
            "name": "benchmarks/test_streaming_throughput.py::test_stdout_lines_throughput",
            "value": 6.860354836075162,
            "unit": "iter/sec",
            "range": "stddev: 0.005391203997917997",
            "extra": "mean: 145.76505499999826 msec\nrounds: 7"
          },
          {
            "name": "benchmarks/test_supervisor.py::test_live_supervisor_session_restarts",
            "value": 15.73341578873878,
            "unit": "iter/sec",
            "range": "stddev: 0.0008923388348866342",
            "extra": "mean: 63.558988933334604 msec\nrounds: 15"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "dependabot[bot]",
            "username": "dependabot[bot]",
            "email": "49699333+dependabot[bot]@users.noreply.github.com"
          },
          "committer": {
            "name": "Zhelezniakou Anton",
            "username": "ZelAnton",
            "email": "github@zelanton.net"
          },
          "id": "e56827e7c1d0bcfb445cda9595a4cc2f42a7f5a5",
          "message": "Update: Bump the python-dependencies group with 4 updates\n\nBumps the python-dependencies group with 4 updates: [maturin](https://github.com/pyo3/maturin), [ruff](https://github.com/astral-sh/ruff), [hypothesis](https://github.com/HypothesisWorks/hypothesis) and [pytest-benchmark](https://github.com/ionelmc/pytest-benchmark).\n\n\nUpdates `maturin` from 1.14.1 to 1.15.0\n- [Release notes](https://github.com/pyo3/maturin/releases)\n- [Changelog](https://github.com/PyO3/maturin/blob/main/Changelog.md)\n- [Commits](https://github.com/pyo3/maturin/compare/v1.14.1...v1.15.0)\n\nUpdates `ruff` from 0.16.4 to 0.16.5\n- [Release notes](https://github.com/astral-sh/ruff/releases)\n- [Changelog](https://github.com/astral-sh/ruff/blob/main/CHANGELOG.md)\n- [Commits](https://github.com/astral-sh/ruff/compare/0.16.4...0.16.5)\n\nUpdates `hypothesis` from 6.165.10 to 6.167.0\n- [Release notes](https://github.com/HypothesisWorks/hypothesis/releases)\n- [Commits](https://github.com/HypothesisWorks/hypothesis/compare/v6.165.10...v6.167.0)\n\nUpdates `pytest-benchmark` from 5.2.3 to 5.3.0\n- [Release notes](https://github.com/ionelmc/pytest-benchmark/releases)\n- [Changelog](https://github.com/ionelmc/pytest-benchmark/blob/master/CHANGELOG.rst)\n- [Commits](https://github.com/ionelmc/pytest-benchmark/compare/v5.2.3...v5.3.0)\n\n---\nupdated-dependencies:\n- dependency-name: maturin\n  dependency-version: 1.15.0\n  dependency-type: direct:development\n  update-type: version-update:semver-minor\n  dependency-group: python-dependencies\n- dependency-name: ruff\n  dependency-version: 0.16.5\n  dependency-type: direct:development\n  update-type: version-update:semver-patch\n  dependency-group: python-dependencies\n- dependency-name: hypothesis\n  dependency-version: 6.167.0\n  dependency-type: direct:development\n  update-type: version-update:semver-minor\n  dependency-group: python-dependencies\n- dependency-name: pytest-benchmark\n  dependency-version: 5.3.0\n  dependency-type: direct:development\n  update-type: version-update:semver-minor\n  dependency-group: python-dependencies\n...\n\nSigned-off-by: dependabot[bot] <support@github.com>",
          "timestamp": "2026-09-02T05:35:51Z",
          "url": "https://github.com/ZelAnton/processkit-py/commit/e56827e7c1d0bcfb445cda9595a4cc2f42a7f5a5"
        },
        "date": 1793354341060,
        "tool": "pytest",
        "benches": [
          {
            "name": "benchmarks/test_aoutput_as_completed.py::test_aoutput_as_completed_throughput",
            "value": 19.72669150254523,
            "unit": "iter/sec",
            "range": "stddev: 0.0015168441196881381",
            "extra": "mean: 50.69273779999932 msec\nrounds: 20"
          },
          {
            "name": "benchmarks/test_lifecycle_events.py::test_lifecycle_events_throughput",
            "value": 33.88197577727228,
            "unit": "iter/sec",
            "range": "stddev: 0.001018793901591233",
            "extra": "mean: 29.514217428571296 msec\nrounds: 35"
          },
          {
            "name": "benchmarks/test_output_all.py::test_output_all_concurrency[1]",
            "value": 112.23611662832651,
            "unit": "iter/sec",
            "range": "stddev: 0.00014841825214212498",
            "extra": "mean: 8.909787954545257 msec\nrounds: 110"
          },
          {
            "name": "benchmarks/test_output_all.py::test_output_all_concurrency[10]",
            "value": 30.533716638088457,
            "unit": "iter/sec",
            "range": "stddev: 0.0011975661038620667",
            "extra": "mean: 32.75068056250241 msec\nrounds: 32"
          },
          {
            "name": "benchmarks/test_output_all.py::test_output_all_concurrency[50]",
            "value": 6.0879438803590915,
            "unit": "iter/sec",
            "range": "stddev: 0.001956843485342833",
            "extra": "mean: 164.25907000000402 msec\nrounds: 7"
          },
          {
            "name": "benchmarks/test_output_all.py::test_aoutput_all_concurrency[1]",
            "value": 111.10176040236182,
            "unit": "iter/sec",
            "range": "stddev: 0.00009967626268627871",
            "extra": "mean: 9.000757471154722 msec\nrounds: 104"
          },
          {
            "name": "benchmarks/test_output_all.py::test_aoutput_all_concurrency[10]",
            "value": 29.75374320941179,
            "unit": "iter/sec",
            "range": "stddev: 0.0011379604684547896",
            "extra": "mean: 33.609216593752045 msec\nrounds: 32"
          },
          {
            "name": "benchmarks/test_output_all.py::test_aoutput_all_concurrency[50]",
            "value": 6.014682615298676,
            "unit": "iter/sec",
            "range": "stddev: 0.0021147011631010245",
            "extra": "mean: 166.25981185714522 msec\nrounds: 7"
          },
          {
            "name": "benchmarks/test_process_group.py::test_process_group_start_exit",
            "value": 112.18466413606359,
            "unit": "iter/sec",
            "range": "stddev: 0.00013563089706737988",
            "extra": "mean: 8.913874349056714 msec\nrounds: 106"
          },
          {
            "name": "benchmarks/test_pty.py::test_pty_output_relay",
            "value": 66.83697863659475,
            "unit": "iter/sec",
            "range": "stddev: 0.00041894597205904865",
            "extra": "mean: 14.961777453124991 msec\nrounds: 64"
          },
          {
            "name": "benchmarks/test_spawn_capture.py::test_spawn_capture_processkit",
            "value": 109.61551075835548,
            "unit": "iter/sec",
            "range": "stddev: 0.00019563880300901132",
            "extra": "mean: 9.12279651923051 msec\nrounds: 104"
          },
          {
            "name": "benchmarks/test_spawn_capture.py::test_spawn_capture_subprocess",
            "value": 113.25530831259582,
            "unit": "iter/sec",
            "range": "stddev: 0.00009536552651494852",
            "extra": "mean: 8.82960820909075 msec\nrounds: 110"
          },
          {
            "name": "benchmarks/test_spawn_capture.py::test_spawn_capture_asyncio_subprocess",
            "value": 109.5923219366281,
            "unit": "iter/sec",
            "range": "stddev: 0.00014638485368053688",
            "extra": "mean: 9.124726826923617 msec\nrounds: 104"
          },
          {
            "name": "benchmarks/test_streaming_throughput.py::test_stdout_lines_throughput",
            "value": 4.756358562439302,
            "unit": "iter/sec",
            "range": "stddev: 0.005510419972699309",
            "extra": "mean: 210.24487260000626 msec\nrounds: 5"
          },
          {
            "name": "benchmarks/test_supervisor.py::test_live_supervisor_session_restarts",
            "value": 12.88024213618751,
            "unit": "iter/sec",
            "range": "stddev: 0.0007018509866130883",
            "extra": "mean: 77.63829199999769 msec\nrounds: 13"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "dependabot[bot]",
            "username": "dependabot[bot]",
            "email": "49699333+dependabot[bot]@users.noreply.github.com"
          },
          "committer": {
            "name": "Zhelezniakou Anton",
            "username": "ZelAnton",
            "email": "github@zelanton.net"
          },
          "id": "e56827e7c1d0bcfb445cda9595a4cc2f42a7f5a5",
          "message": "Update: Bump the python-dependencies group with 4 updates\n\nBumps the python-dependencies group with 4 updates: [maturin](https://github.com/pyo3/maturin), [ruff](https://github.com/astral-sh/ruff), [hypothesis](https://github.com/HypothesisWorks/hypothesis) and [pytest-benchmark](https://github.com/ionelmc/pytest-benchmark).\n\n\nUpdates `maturin` from 1.14.1 to 1.15.0\n- [Release notes](https://github.com/pyo3/maturin/releases)\n- [Changelog](https://github.com/PyO3/maturin/blob/main/Changelog.md)\n- [Commits](https://github.com/pyo3/maturin/compare/v1.14.1...v1.15.0)\n\nUpdates `ruff` from 0.16.4 to 0.16.5\n- [Release notes](https://github.com/astral-sh/ruff/releases)\n- [Changelog](https://github.com/astral-sh/ruff/blob/main/CHANGELOG.md)\n- [Commits](https://github.com/astral-sh/ruff/compare/0.16.4...0.16.5)\n\nUpdates `hypothesis` from 6.165.10 to 6.167.0\n- [Release notes](https://github.com/HypothesisWorks/hypothesis/releases)\n- [Commits](https://github.com/HypothesisWorks/hypothesis/compare/v6.165.10...v6.167.0)\n\nUpdates `pytest-benchmark` from 5.2.3 to 5.3.0\n- [Release notes](https://github.com/ionelmc/pytest-benchmark/releases)\n- [Changelog](https://github.com/ionelmc/pytest-benchmark/blob/master/CHANGELOG.rst)\n- [Commits](https://github.com/ionelmc/pytest-benchmark/compare/v5.2.3...v5.3.0)\n\n---\nupdated-dependencies:\n- dependency-name: maturin\n  dependency-version: 1.15.0\n  dependency-type: direct:development\n  update-type: version-update:semver-minor\n  dependency-group: python-dependencies\n- dependency-name: ruff\n  dependency-version: 0.16.5\n  dependency-type: direct:development\n  update-type: version-update:semver-patch\n  dependency-group: python-dependencies\n- dependency-name: hypothesis\n  dependency-version: 6.167.0\n  dependency-type: direct:development\n  update-type: version-update:semver-minor\n  dependency-group: python-dependencies\n- dependency-name: pytest-benchmark\n  dependency-version: 5.3.0\n  dependency-type: direct:development\n  update-type: version-update:semver-minor\n  dependency-group: python-dependencies\n...\n\nSigned-off-by: dependabot[bot] <support@github.com>",
          "timestamp": "2026-09-02T05:35:51Z",
          "url": "https://github.com/ZelAnton/processkit-py/commit/e56827e7c1d0bcfb445cda9595a4cc2f42a7f5a5"
        },
        "date": 1793439398739,
        "tool": "pytest",
        "benches": [
          {
            "name": "benchmarks/test_aoutput_as_completed.py::test_aoutput_as_completed_throughput",
            "value": 16.43635342451901,
            "unit": "iter/sec",
            "range": "stddev: 0.0023231883759560644",
            "extra": "mean: 60.84074576470504 msec\nrounds: 17"
          },
          {
            "name": "benchmarks/test_lifecycle_events.py::test_lifecycle_events_throughput",
            "value": 28.972875968234415,
            "unit": "iter/sec",
            "range": "stddev: 0.002561514222214826",
            "extra": "mean: 34.51504093333332 msec\nrounds: 30"
          },
          {
            "name": "benchmarks/test_output_all.py::test_output_all_concurrency[1]",
            "value": 102.47716297930896,
            "unit": "iter/sec",
            "range": "stddev: 0.00013906759750279904",
            "extra": "mean: 9.758271705881523 msec\nrounds: 102"
          },
          {
            "name": "benchmarks/test_output_all.py::test_output_all_concurrency[10]",
            "value": 25.830999048933723,
            "unit": "iter/sec",
            "range": "stddev: 0.001120773738228555",
            "extra": "mean: 38.713175518516344 msec\nrounds: 27"
          },
          {
            "name": "benchmarks/test_output_all.py::test_output_all_concurrency[50]",
            "value": 5.259865666379513,
            "unit": "iter/sec",
            "range": "stddev: 0.0015721644721350338",
            "extra": "mean: 190.11892383333873 msec\nrounds: 6"
          },
          {
            "name": "benchmarks/test_output_all.py::test_aoutput_all_concurrency[1]",
            "value": 98.90626199818904,
            "unit": "iter/sec",
            "range": "stddev: 0.0005336819747357127",
            "extra": "mean: 10.110583291665698 msec\nrounds: 96"
          },
          {
            "name": "benchmarks/test_output_all.py::test_aoutput_all_concurrency[10]",
            "value": 25.775607489956535,
            "unit": "iter/sec",
            "range": "stddev: 0.0006610569405944473",
            "extra": "mean: 38.796369799999866 msec\nrounds: 25"
          },
          {
            "name": "benchmarks/test_output_all.py::test_aoutput_all_concurrency[50]",
            "value": 5.247568716796594,
            "unit": "iter/sec",
            "range": "stddev: 0.0012914913913841923",
            "extra": "mean: 190.5644411666619 msec\nrounds: 6"
          },
          {
            "name": "benchmarks/test_process_group.py::test_process_group_start_exit",
            "value": 102.164960097042,
            "unit": "iter/sec",
            "range": "stddev: 0.0004596278556546835",
            "extra": "mean: 9.788091720000125 msec\nrounds: 100"
          },
          {
            "name": "benchmarks/test_pty.py::test_pty_output_relay",
            "value": 66.18233780884019,
            "unit": "iter/sec",
            "range": "stddev: 0.0004708550396340493",
            "extra": "mean: 15.10977147541057 msec\nrounds: 61"
          },
          {
            "name": "benchmarks/test_spawn_capture.py::test_spawn_capture_processkit",
            "value": 101.77740962383567,
            "unit": "iter/sec",
            "range": "stddev: 0.0002497197303494984",
            "extra": "mean: 9.825363051545045 msec\nrounds: 97"
          },
          {
            "name": "benchmarks/test_spawn_capture.py::test_spawn_capture_subprocess",
            "value": 103.42358983865063,
            "unit": "iter/sec",
            "range": "stddev: 0.0002189632516626157",
            "extra": "mean: 9.668973989010464 msec\nrounds: 91"
          },
          {
            "name": "benchmarks/test_spawn_capture.py::test_spawn_capture_asyncio_subprocess",
            "value": 102.00546193182859,
            "unit": "iter/sec",
            "range": "stddev: 0.00017035023771637826",
            "extra": "mean: 9.803396612902075 msec\nrounds: 93"
          },
          {
            "name": "benchmarks/test_streaming_throughput.py::test_stdout_lines_throughput",
            "value": 3.8674091207314465,
            "unit": "iter/sec",
            "range": "stddev: 0.022239442822076204",
            "extra": "mean: 258.57104040000536 msec\nrounds: 5"
          },
          {
            "name": "benchmarks/test_supervisor.py::test_live_supervisor_session_restarts",
            "value": 12.118309382171473,
            "unit": "iter/sec",
            "range": "stddev: 0.0011796631458485523",
            "extra": "mean: 82.5197614999998 msec\nrounds: 12"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "dependabot[bot]",
            "username": "dependabot[bot]",
            "email": "49699333+dependabot[bot]@users.noreply.github.com"
          },
          "committer": {
            "name": "Zhelezniakou Anton",
            "username": "ZelAnton",
            "email": "github@zelanton.net"
          },
          "id": "e56827e7c1d0bcfb445cda9595a4cc2f42a7f5a5",
          "message": "Update: Bump the python-dependencies group with 4 updates\n\nBumps the python-dependencies group with 4 updates: [maturin](https://github.com/pyo3/maturin), [ruff](https://github.com/astral-sh/ruff), [hypothesis](https://github.com/HypothesisWorks/hypothesis) and [pytest-benchmark](https://github.com/ionelmc/pytest-benchmark).\n\n\nUpdates `maturin` from 1.14.1 to 1.15.0\n- [Release notes](https://github.com/pyo3/maturin/releases)\n- [Changelog](https://github.com/PyO3/maturin/blob/main/Changelog.md)\n- [Commits](https://github.com/pyo3/maturin/compare/v1.14.1...v1.15.0)\n\nUpdates `ruff` from 0.16.4 to 0.16.5\n- [Release notes](https://github.com/astral-sh/ruff/releases)\n- [Changelog](https://github.com/astral-sh/ruff/blob/main/CHANGELOG.md)\n- [Commits](https://github.com/astral-sh/ruff/compare/0.16.4...0.16.5)\n\nUpdates `hypothesis` from 6.165.10 to 6.167.0\n- [Release notes](https://github.com/HypothesisWorks/hypothesis/releases)\n- [Commits](https://github.com/HypothesisWorks/hypothesis/compare/v6.165.10...v6.167.0)\n\nUpdates `pytest-benchmark` from 5.2.3 to 5.3.0\n- [Release notes](https://github.com/ionelmc/pytest-benchmark/releases)\n- [Changelog](https://github.com/ionelmc/pytest-benchmark/blob/master/CHANGELOG.rst)\n- [Commits](https://github.com/ionelmc/pytest-benchmark/compare/v5.2.3...v5.3.0)\n\n---\nupdated-dependencies:\n- dependency-name: maturin\n  dependency-version: 1.15.0\n  dependency-type: direct:development\n  update-type: version-update:semver-minor\n  dependency-group: python-dependencies\n- dependency-name: ruff\n  dependency-version: 0.16.5\n  dependency-type: direct:development\n  update-type: version-update:semver-patch\n  dependency-group: python-dependencies\n- dependency-name: hypothesis\n  dependency-version: 6.167.0\n  dependency-type: direct:development\n  update-type: version-update:semver-minor\n  dependency-group: python-dependencies\n- dependency-name: pytest-benchmark\n  dependency-version: 5.3.0\n  dependency-type: direct:development\n  update-type: version-update:semver-minor\n  dependency-group: python-dependencies\n...\n\nSigned-off-by: dependabot[bot] <support@github.com>",
          "timestamp": "2026-09-02T05:35:51Z",
          "url": "https://github.com/ZelAnton/processkit-py/commit/e56827e7c1d0bcfb445cda9595a4cc2f42a7f5a5"
        },
        "date": 1793528780634,
        "tool": "pytest",
        "benches": [
          {
            "name": "benchmarks/test_aoutput_as_completed.py::test_aoutput_as_completed_throughput",
            "value": 14.82310434965621,
            "unit": "iter/sec",
            "range": "stddev: 0.0014200109049172889",
            "extra": "mean: 67.46225192857074 msec\nrounds: 14"
          },
          {
            "name": "benchmarks/test_lifecycle_events.py::test_lifecycle_events_throughput",
            "value": 26.868494274506176,
            "unit": "iter/sec",
            "range": "stddev: 0.00123387799304908",
            "extra": "mean: 37.2183118928565 msec\nrounds: 28"
          },
          {
            "name": "benchmarks/test_output_all.py::test_output_all_concurrency[1]",
            "value": 83.7092579240289,
            "unit": "iter/sec",
            "range": "stddev: 0.0003024863502466788",
            "extra": "mean: 11.946109962025456 msec\nrounds: 79"
          },
          {
            "name": "benchmarks/test_output_all.py::test_output_all_concurrency[10]",
            "value": 22.94420217003628,
            "unit": "iter/sec",
            "range": "stddev: 0.0010094397735876388",
            "extra": "mean: 43.58399532000021 msec\nrounds: 25"
          },
          {
            "name": "benchmarks/test_output_all.py::test_output_all_concurrency[50]",
            "value": 4.574782833572172,
            "unit": "iter/sec",
            "range": "stddev: 0.0017002660665104423",
            "extra": "mean: 218.5896109999959 msec\nrounds: 5"
          },
          {
            "name": "benchmarks/test_output_all.py::test_aoutput_all_concurrency[1]",
            "value": 83.44869924767873,
            "unit": "iter/sec",
            "range": "stddev: 0.0002850438606486564",
            "extra": "mean: 11.983410274999784 msec\nrounds: 80"
          },
          {
            "name": "benchmarks/test_output_all.py::test_aoutput_all_concurrency[10]",
            "value": 22.953270629894675,
            "unit": "iter/sec",
            "range": "stddev: 0.0011589297774804374",
            "extra": "mean: 43.56677599999999 msec\nrounds: 22"
          },
          {
            "name": "benchmarks/test_output_all.py::test_aoutput_all_concurrency[50]",
            "value": 4.5827867974360394,
            "unit": "iter/sec",
            "range": "stddev: 0.0028090918701220557",
            "extra": "mean: 218.20783819999576 msec\nrounds: 5"
          },
          {
            "name": "benchmarks/test_process_group.py::test_process_group_start_exit",
            "value": 85.10235037467665,
            "unit": "iter/sec",
            "range": "stddev: 0.00021485544576281372",
            "extra": "mean: 11.750556777778062 msec\nrounds: 81"
          },
          {
            "name": "benchmarks/test_pty.py::test_pty_output_relay",
            "value": 52.60751687828807,
            "unit": "iter/sec",
            "range": "stddev: 0.00032436561871441696",
            "extra": "mean: 19.008690379999962 msec\nrounds: 50"
          },
          {
            "name": "benchmarks/test_spawn_capture.py::test_spawn_capture_processkit",
            "value": 85.78405009042514,
            "unit": "iter/sec",
            "range": "stddev: 0.0001546278365371001",
            "extra": "mean: 11.657178682352932 msec\nrounds: 85"
          },
          {
            "name": "benchmarks/test_spawn_capture.py::test_spawn_capture_subprocess",
            "value": 86.32993574843577,
            "unit": "iter/sec",
            "range": "stddev: 0.00016315583203317747",
            "extra": "mean: 11.583467441861488 msec\nrounds: 86"
          },
          {
            "name": "benchmarks/test_spawn_capture.py::test_spawn_capture_asyncio_subprocess",
            "value": 82.4776529148561,
            "unit": "iter/sec",
            "range": "stddev: 0.0002599145862465362",
            "extra": "mean: 12.12449632911265 msec\nrounds: 79"
          },
          {
            "name": "benchmarks/test_streaming_throughput.py::test_stdout_lines_throughput",
            "value": 3.776609508132477,
            "unit": "iter/sec",
            "range": "stddev: 0.006520710078241766",
            "extra": "mean: 264.78776739999716 msec\nrounds: 5"
          },
          {
            "name": "benchmarks/test_supervisor.py::test_live_supervisor_session_restarts",
            "value": 10.524572910127699,
            "unit": "iter/sec",
            "range": "stddev: 0.001010373794063208",
            "extra": "mean: 95.01573209091548 msec\nrounds: 11"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Anton Zhelezniakou",
            "username": "ZelAnton",
            "email": "github@zelanton.net"
          },
          "committer": {
            "name": "Anton Zhelezniakou",
            "username": "ZelAnton",
            "email": "github@zelanton.net"
          },
          "id": "3755e7bba2512222114651d2f38d23472b621b8b",
          "message": "CI: Run hardening weekly and limit diagnostic artifact retention",
          "timestamp": "2026-11-01T14:09:29Z",
          "url": "https://github.com/ZelAnton/processkit-py/commit/3755e7bba2512222114651d2f38d23472b621b8b"
        },
        "date": 1794047059168,
        "tool": "pytest",
        "benches": [
          {
            "name": "benchmarks/test_aoutput_as_completed.py::test_aoutput_as_completed_throughput",
            "value": 15.212584149803527,
            "unit": "iter/sec",
            "range": "stddev: 0.0009196968806013382",
            "extra": "mean: 65.73505133333413 msec\nrounds: 15"
          },
          {
            "name": "benchmarks/test_lifecycle_events.py::test_lifecycle_events_throughput",
            "value": 22.33887356541071,
            "unit": "iter/sec",
            "range": "stddev: 0.004358939020587474",
            "extra": "mean: 44.76501454166382 msec\nrounds: 24"
          },
          {
            "name": "benchmarks/test_output_all.py::test_output_all_concurrency[1]",
            "value": 88.91908604297494,
            "unit": "iter/sec",
            "range": "stddev: 0.00025883329993220015",
            "extra": "mean: 11.246179470588531 msec\nrounds: 85"
          },
          {
            "name": "benchmarks/test_output_all.py::test_output_all_concurrency[10]",
            "value": 23.122582498185075,
            "unit": "iter/sec",
            "range": "stddev: 0.0010737705084490395",
            "extra": "mean: 43.24776439130411 msec\nrounds: 23"
          },
          {
            "name": "benchmarks/test_output_all.py::test_output_all_concurrency[50]",
            "value": 4.648004577518545,
            "unit": "iter/sec",
            "range": "stddev: 0.0011002525359812892",
            "extra": "mean: 215.14608759999874 msec\nrounds: 5"
          },
          {
            "name": "benchmarks/test_output_all.py::test_aoutput_all_concurrency[1]",
            "value": 88.08159657763245,
            "unit": "iter/sec",
            "range": "stddev: 0.0003150889413772234",
            "extra": "mean: 11.353109376470377 msec\nrounds: 85"
          },
          {
            "name": "benchmarks/test_output_all.py::test_aoutput_all_concurrency[10]",
            "value": 23.545040316132727,
            "unit": "iter/sec",
            "range": "stddev: 0.000808338272353367",
            "extra": "mean: 42.47178966666768 msec\nrounds: 24"
          },
          {
            "name": "benchmarks/test_output_all.py::test_aoutput_all_concurrency[50]",
            "value": 4.712378041194016,
            "unit": "iter/sec",
            "range": "stddev: 0.0005401509562353865",
            "extra": "mean: 212.20708340000272 msec\nrounds: 5"
          },
          {
            "name": "benchmarks/test_process_group.py::test_process_group_start_exit",
            "value": 89.20553981121186,
            "unit": "iter/sec",
            "range": "stddev: 0.0004713058117725343",
            "extra": "mean: 11.210066124999944 msec\nrounds: 88"
          },
          {
            "name": "benchmarks/test_pty.py::test_pty_output_relay",
            "value": 53.15016464606657,
            "unit": "iter/sec",
            "range": "stddev: 0.0009236840451764972",
            "extra": "mean: 18.81461716363669 msec\nrounds: 55"
          },
          {
            "name": "benchmarks/test_spawn_capture.py::test_spawn_capture_processkit",
            "value": 88.73602740589466,
            "unit": "iter/sec",
            "range": "stddev: 0.0003336222051767514",
            "extra": "mean: 11.269379858823507 msec\nrounds: 85"
          },
          {
            "name": "benchmarks/test_spawn_capture.py::test_spawn_capture_subprocess",
            "value": 92.22176599928454,
            "unit": "iter/sec",
            "range": "stddev: 0.00013030863462728455",
            "extra": "mean: 10.843427136363427 msec\nrounds: 88"
          },
          {
            "name": "benchmarks/test_spawn_capture.py::test_spawn_capture_asyncio_subprocess",
            "value": 90.02556703597537,
            "unit": "iter/sec",
            "range": "stddev: 0.00011051192635438151",
            "extra": "mean: 11.107955583333203 msec\nrounds: 84"
          },
          {
            "name": "benchmarks/test_streaming_throughput.py::test_stdout_lines_throughput",
            "value": 3.0998077865607896,
            "unit": "iter/sec",
            "range": "stddev: 0.019368656335604657",
            "extra": "mean: 322.60064780000164 msec\nrounds: 5"
          },
          {
            "name": "benchmarks/test_supervisor.py::test_live_supervisor_session_restarts",
            "value": 11.033154530064738,
            "unit": "iter/sec",
            "range": "stddev: 0.0012659347779525598",
            "extra": "mean: 90.63590990908855 msec\nrounds: 11"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Anton Zhelezniakou",
            "username": "ZelAnton",
            "email": "github@zelanton.net"
          },
          "committer": {
            "name": "Anton Zhelezniakou",
            "username": "ZelAnton",
            "email": "github@zelanton.net"
          },
          "id": "3755e7bba2512222114651d2f38d23472b621b8b",
          "message": "CI: Run hardening weekly and limit diagnostic artifact retention",
          "timestamp": "2026-11-01T14:09:29Z",
          "url": "https://github.com/ZelAnton/processkit-py/commit/3755e7bba2512222114651d2f38d23472b621b8b"
        },
        "date": 1794652719536,
        "tool": "pytest",
        "benches": [
          {
            "name": "benchmarks/test_aoutput_as_completed.py::test_aoutput_as_completed_throughput",
            "value": 15.83476250510281,
            "unit": "iter/sec",
            "range": "stddev: 0.005013363697304351",
            "extra": "mean: 63.15219439999471 msec\nrounds: 15"
          },
          {
            "name": "benchmarks/test_lifecycle_events.py::test_lifecycle_events_throughput",
            "value": 27.54403718931838,
            "unit": "iter/sec",
            "range": "stddev: 0.0022629674691021554",
            "extra": "mean: 36.30549846875031 msec\nrounds: 32"
          },
          {
            "name": "benchmarks/test_output_all.py::test_output_all_concurrency[1]",
            "value": 96.952316354026,
            "unit": "iter/sec",
            "range": "stddev: 0.00026803701833230816",
            "extra": "mean: 10.314348719100762 msec\nrounds: 89"
          },
          {
            "name": "benchmarks/test_output_all.py::test_output_all_concurrency[10]",
            "value": 25.12582090635277,
            "unit": "iter/sec",
            "range": "stddev: 0.0012503854107481112",
            "extra": "mean: 39.799694653843595 msec\nrounds: 26"
          },
          {
            "name": "benchmarks/test_output_all.py::test_output_all_concurrency[50]",
            "value": 5.023560267407619,
            "unit": "iter/sec",
            "range": "stddev: 0.001014395033830941",
            "extra": "mean: 199.06200916666705 msec\nrounds: 6"
          },
          {
            "name": "benchmarks/test_output_all.py::test_aoutput_all_concurrency[1]",
            "value": 92.9005238995897,
            "unit": "iter/sec",
            "range": "stddev: 0.00030900720306137645",
            "extra": "mean: 10.764201944445833 msec\nrounds: 90"
          },
          {
            "name": "benchmarks/test_output_all.py::test_aoutput_all_concurrency[10]",
            "value": 24.8207428329874,
            "unit": "iter/sec",
            "range": "stddev: 0.0010633752911317917",
            "extra": "mean: 40.28888284000004 msec\nrounds: 25"
          },
          {
            "name": "benchmarks/test_output_all.py::test_aoutput_all_concurrency[50]",
            "value": 5.0509882208954675,
            "unit": "iter/sec",
            "range": "stddev: 0.0026733175146288323",
            "extra": "mean: 197.9810595999993 msec\nrounds: 5"
          },
          {
            "name": "benchmarks/test_process_group.py::test_process_group_start_exit",
            "value": 95.69443952357865,
            "unit": "iter/sec",
            "range": "stddev: 0.0003348535284561909",
            "extra": "mean: 10.449927968422918 msec\nrounds: 95"
          },
          {
            "name": "benchmarks/test_pty.py::test_pty_output_relay",
            "value": 60.73222502765315,
            "unit": "iter/sec",
            "range": "stddev: 0.000603334057605924",
            "extra": "mean: 16.46572309090719 msec\nrounds: 66"
          },
          {
            "name": "benchmarks/test_spawn_capture.py::test_spawn_capture_processkit",
            "value": 96.99572995907235,
            "unit": "iter/sec",
            "range": "stddev: 0.00028314710591277874",
            "extra": "mean: 10.309732195653902 msec\nrounds: 92"
          },
          {
            "name": "benchmarks/test_spawn_capture.py::test_spawn_capture_subprocess",
            "value": 100.10979426977673,
            "unit": "iter/sec",
            "range": "stddev: 0.00016953816451785212",
            "extra": "mean: 9.98903261458306 msec\nrounds: 96"
          },
          {
            "name": "benchmarks/test_spawn_capture.py::test_spawn_capture_asyncio_subprocess",
            "value": 96.80032703999858,
            "unit": "iter/sec",
            "range": "stddev: 0.00024499676609719825",
            "extra": "mean: 10.330543610527194 msec\nrounds: 95"
          },
          {
            "name": "benchmarks/test_streaming_throughput.py::test_stdout_lines_throughput",
            "value": 3.770467218719748,
            "unit": "iter/sec",
            "range": "stddev: 0.011068975239611758",
            "extra": "mean: 265.21912060000545 msec\nrounds: 5"
          },
          {
            "name": "benchmarks/test_supervisor.py::test_live_supervisor_session_restarts",
            "value": 11.321366423226614,
            "unit": "iter/sec",
            "range": "stddev: 0.00235673898049223",
            "extra": "mean: 88.32856058332557 msec\nrounds: 12"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Anton Zhelezniakou",
            "username": "ZelAnton",
            "email": "github@zelanton.net"
          },
          "committer": {
            "name": "Anton Zhelezniakou",
            "username": "ZelAnton",
            "email": "github@zelanton.net"
          },
          "id": "3755e7bba2512222114651d2f38d23472b621b8b",
          "message": "CI: Run hardening weekly and limit diagnostic artifact retention",
          "timestamp": "2026-11-01T14:09:29Z",
          "url": "https://github.com/ZelAnton/processkit-py/commit/3755e7bba2512222114651d2f38d23472b621b8b"
        },
        "date": 1795259940184,
        "tool": "pytest",
        "benches": [
          {
            "name": "benchmarks/test_aoutput_as_completed.py::test_aoutput_as_completed_throughput",
            "value": 15.328504224854395,
            "unit": "iter/sec",
            "range": "stddev: 0.0042681031730822825",
            "extra": "mean: 65.23793746153981 msec\nrounds: 13"
          },
          {
            "name": "benchmarks/test_lifecycle_events.py::test_lifecycle_events_throughput",
            "value": 22.137846712624853,
            "unit": "iter/sec",
            "range": "stddev: 0.004865974653596583",
            "extra": "mean: 45.17151161904633 msec\nrounds: 21"
          },
          {
            "name": "benchmarks/test_output_all.py::test_output_all_concurrency[1]",
            "value": 91.43062229227591,
            "unit": "iter/sec",
            "range": "stddev: 0.0005997961830765827",
            "extra": "mean: 10.937254662921399 msec\nrounds: 89"
          },
          {
            "name": "benchmarks/test_output_all.py::test_output_all_concurrency[10]",
            "value": 24.157253695329896,
            "unit": "iter/sec",
            "range": "stddev: 0.0008687375168400332",
            "extra": "mean: 41.39543396000022 msec\nrounds: 25"
          },
          {
            "name": "benchmarks/test_output_all.py::test_output_all_concurrency[50]",
            "value": 4.833917855191981,
            "unit": "iter/sec",
            "range": "stddev: 0.00284612593917648",
            "extra": "mean: 206.87153360000252 msec\nrounds: 5"
          },
          {
            "name": "benchmarks/test_output_all.py::test_aoutput_all_concurrency[1]",
            "value": 92.27033452121591,
            "unit": "iter/sec",
            "range": "stddev: 0.00014396045545820666",
            "extra": "mean: 10.837719459769248 msec\nrounds: 87"
          },
          {
            "name": "benchmarks/test_output_all.py::test_aoutput_all_concurrency[10]",
            "value": 24.192361806377434,
            "unit": "iter/sec",
            "range": "stddev: 0.0012878746784986458",
            "extra": "mean: 41.33536064000111 msec\nrounds: 25"
          },
          {
            "name": "benchmarks/test_output_all.py::test_aoutput_all_concurrency[50]",
            "value": 4.833473095785714,
            "unit": "iter/sec",
            "range": "stddev: 0.002558912883507647",
            "extra": "mean: 206.89056920000155 msec\nrounds: 5"
          },
          {
            "name": "benchmarks/test_process_group.py::test_process_group_start_exit",
            "value": 93.90814557070298,
            "unit": "iter/sec",
            "range": "stddev: 0.00015232620401399913",
            "extra": "mean: 10.648703516854189 msec\nrounds: 89"
          },
          {
            "name": "benchmarks/test_pty.py::test_pty_output_relay",
            "value": 57.47989968452193,
            "unit": "iter/sec",
            "range": "stddev: 0.00023633899596901898",
            "extra": "mean: 17.397385964284798 msec\nrounds: 56"
          },
          {
            "name": "benchmarks/test_spawn_capture.py::test_spawn_capture_processkit",
            "value": 92.61900053440249,
            "unit": "iter/sec",
            "range": "stddev: 0.00018647460668691797",
            "extra": "mean: 10.796920655913999 msec\nrounds: 93"
          },
          {
            "name": "benchmarks/test_spawn_capture.py::test_spawn_capture_subprocess",
            "value": 93.04919038269131,
            "unit": "iter/sec",
            "range": "stddev: 0.0002765726108670147",
            "extra": "mean: 10.747003771738528 msec\nrounds: 92"
          },
          {
            "name": "benchmarks/test_spawn_capture.py::test_spawn_capture_asyncio_subprocess",
            "value": 91.13294011635436,
            "unit": "iter/sec",
            "range": "stddev: 0.00015408149740437027",
            "extra": "mean: 10.97298077647057 msec\nrounds: 85"
          },
          {
            "name": "benchmarks/test_streaming_throughput.py::test_stdout_lines_throughput",
            "value": 3.267318598667453,
            "unit": "iter/sec",
            "range": "stddev: 0.00713552731913346",
            "extra": "mean: 306.0613679999989 msec\nrounds: 5"
          },
          {
            "name": "benchmarks/test_supervisor.py::test_live_supervisor_session_restarts",
            "value": 11.220654931001935,
            "unit": "iter/sec",
            "range": "stddev: 0.0014928159085443296",
            "extra": "mean: 89.12135754545534 msec\nrounds: 11"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Anton Zhelezniakou",
            "username": "ZelAnton",
            "email": "github@zelanton.net"
          },
          "committer": {
            "name": "Anton Zhelezniakou",
            "username": "ZelAnton",
            "email": "github@zelanton.net"
          },
          "id": "3755e7bba2512222114651d2f38d23472b621b8b",
          "message": "CI: Run hardening weekly and limit diagnostic artifact retention",
          "timestamp": "2026-11-01T14:09:29Z",
          "url": "https://github.com/ZelAnton/processkit-py/commit/3755e7bba2512222114651d2f38d23472b621b8b"
        },
        "date": 1795867107195,
        "tool": "pytest",
        "benches": [
          {
            "name": "benchmarks/test_aoutput_as_completed.py::test_aoutput_as_completed_throughput",
            "value": 22.209450509443442,
            "unit": "iter/sec",
            "range": "stddev: 0.0013041400214894847",
            "extra": "mean: 45.02587759092917 msec\nrounds: 22"
          },
          {
            "name": "benchmarks/test_lifecycle_events.py::test_lifecycle_events_throughput",
            "value": 38.76800276649186,
            "unit": "iter/sec",
            "range": "stddev: 0.0011866898064121832",
            "extra": "mean: 25.79446782500554 msec\nrounds: 40"
          },
          {
            "name": "benchmarks/test_output_all.py::test_output_all_concurrency[1]",
            "value": 127.50879798071657,
            "unit": "iter/sec",
            "range": "stddev: 0.0002296663490782962",
            "extra": "mean: 7.84259608620287 msec\nrounds: 116"
          },
          {
            "name": "benchmarks/test_output_all.py::test_output_all_concurrency[10]",
            "value": 33.79022385175874,
            "unit": "iter/sec",
            "range": "stddev: 0.0010768620295376777",
            "extra": "mean: 29.594358545451048 msec\nrounds: 33"
          },
          {
            "name": "benchmarks/test_output_all.py::test_output_all_concurrency[50]",
            "value": 6.887070691704304,
            "unit": "iter/sec",
            "range": "stddev: 0.0017495951216237571",
            "extra": "mean: 145.1996131250013 msec\nrounds: 8"
          },
          {
            "name": "benchmarks/test_output_all.py::test_aoutput_all_concurrency[1]",
            "value": 123.45437768275212,
            "unit": "iter/sec",
            "range": "stddev: 0.00017749402152400314",
            "extra": "mean: 8.10015828332761 msec\nrounds: 120"
          },
          {
            "name": "benchmarks/test_output_all.py::test_aoutput_all_concurrency[10]",
            "value": 33.15082630173778,
            "unit": "iter/sec",
            "range": "stddev: 0.0013666045071109507",
            "extra": "mean: 30.165160617657957 msec\nrounds: 34"
          },
          {
            "name": "benchmarks/test_output_all.py::test_aoutput_all_concurrency[50]",
            "value": 6.911930979115227,
            "unit": "iter/sec",
            "range": "stddev: 0.0021095644728709286",
            "extra": "mean: 144.6773706250184 msec\nrounds: 8"
          },
          {
            "name": "benchmarks/test_process_group.py::test_process_group_start_exit",
            "value": 129.51004202457483,
            "unit": "iter/sec",
            "range": "stddev: 0.00015551036333226",
            "extra": "mean: 7.72140896850491 msec\nrounds: 127"
          },
          {
            "name": "benchmarks/test_pty.py::test_pty_output_relay",
            "value": 89.64706359452721,
            "unit": "iter/sec",
            "range": "stddev: 0.00022913260992737892",
            "extra": "mean: 11.154855049385556 msec\nrounds: 81"
          },
          {
            "name": "benchmarks/test_spawn_capture.py::test_spawn_capture_processkit",
            "value": 129.67482541431363,
            "unit": "iter/sec",
            "range": "stddev: 0.00015889824862220608",
            "extra": "mean: 7.711597041329959 msec\nrounds: 121"
          },
          {
            "name": "benchmarks/test_spawn_capture.py::test_spawn_capture_subprocess",
            "value": 129.76777642915135,
            "unit": "iter/sec",
            "range": "stddev: 0.00010050936741937877",
            "extra": "mean: 7.7060733220312585 msec\nrounds: 118"
          },
          {
            "name": "benchmarks/test_spawn_capture.py::test_spawn_capture_asyncio_subprocess",
            "value": 126.40250087210492,
            "unit": "iter/sec",
            "range": "stddev: 0.00012654980466341787",
            "extra": "mean: 7.911235878250607 msec\nrounds: 115"
          },
          {
            "name": "benchmarks/test_streaming_throughput.py::test_stdout_lines_throughput",
            "value": 5.632768011305788,
            "unit": "iter/sec",
            "range": "stddev: 0.0024448170091610224",
            "extra": "mean: 177.5326088333221 msec\nrounds: 6"
          },
          {
            "name": "benchmarks/test_supervisor.py::test_live_supervisor_session_restarts",
            "value": 14.739077949952788,
            "unit": "iter/sec",
            "range": "stddev: 0.0005777589455556312",
            "extra": "mean: 67.84684926666009 msec\nrounds: 15"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Anton Zhelezniakou",
            "username": "ZelAnton",
            "email": "github@zelanton.net"
          },
          "committer": {
            "name": "Anton Zhelezniakou",
            "username": "ZelAnton",
            "email": "github@zelanton.net"
          },
          "id": "3755e7bba2512222114651d2f38d23472b621b8b",
          "message": "CI: Run hardening weekly and limit diagnostic artifact retention",
          "timestamp": "2026-11-01T14:09:29Z",
          "url": "https://github.com/ZelAnton/processkit-py/commit/3755e7bba2512222114651d2f38d23472b621b8b"
        },
        "date": 1796472706911,
        "tool": "pytest",
        "benches": [
          {
            "name": "benchmarks/test_aoutput_as_completed.py::test_aoutput_as_completed_throughput",
            "value": 15.170698745260873,
            "unit": "iter/sec",
            "range": "stddev: 0.0015069627037322614",
            "extra": "mean: 65.91654193333625 msec\nrounds: 15"
          },
          {
            "name": "benchmarks/test_lifecycle_events.py::test_lifecycle_events_throughput",
            "value": 23.15116751932236,
            "unit": "iter/sec",
            "range": "stddev: 0.00360600389927535",
            "extra": "mean: 43.19436586363876 msec\nrounds: 22"
          },
          {
            "name": "benchmarks/test_output_all.py::test_output_all_concurrency[1]",
            "value": 90.592762781856,
            "unit": "iter/sec",
            "range": "stddev: 0.0002542459294331093",
            "extra": "mean: 11.038409352940949 msec\nrounds: 85"
          },
          {
            "name": "benchmarks/test_output_all.py::test_output_all_concurrency[10]",
            "value": 24.077426237020713,
            "unit": "iter/sec",
            "range": "stddev: 0.0008091519482741617",
            "extra": "mean: 41.53267837500133 msec\nrounds: 24"
          },
          {
            "name": "benchmarks/test_output_all.py::test_output_all_concurrency[50]",
            "value": 4.798995871924746,
            "unit": "iter/sec",
            "range": "stddev: 0.0015398469776870404",
            "extra": "mean: 208.37692440000524 msec\nrounds: 5"
          },
          {
            "name": "benchmarks/test_output_all.py::test_aoutput_all_concurrency[1]",
            "value": 92.03689125924582,
            "unit": "iter/sec",
            "range": "stddev: 0.00010886172210513179",
            "extra": "mean: 10.865208356323555 msec\nrounds: 87"
          },
          {
            "name": "benchmarks/test_output_all.py::test_aoutput_all_concurrency[10]",
            "value": 24.061021290835924,
            "unit": "iter/sec",
            "range": "stddev: 0.001136875878851904",
            "extra": "mean: 41.56099560000257 msec\nrounds: 25"
          },
          {
            "name": "benchmarks/test_output_all.py::test_aoutput_all_concurrency[50]",
            "value": 4.65977223790039,
            "unit": "iter/sec",
            "range": "stddev: 0.0010299213483047963",
            "extra": "mean: 214.6027636000042 msec\nrounds: 5"
          },
          {
            "name": "benchmarks/test_process_group.py::test_process_group_start_exit",
            "value": 90.18276627885231,
            "unit": "iter/sec",
            "range": "stddev: 0.0002612280809979577",
            "extra": "mean: 11.088593101124445 msec\nrounds: 89"
          },
          {
            "name": "benchmarks/test_pty.py::test_pty_output_relay",
            "value": 54.0431590830169,
            "unit": "iter/sec",
            "range": "stddev: 0.0006590493547604634",
            "extra": "mean: 18.503729555555363 msec\nrounds: 54"
          },
          {
            "name": "benchmarks/test_spawn_capture.py::test_spawn_capture_processkit",
            "value": 90.08914489407044,
            "unit": "iter/sec",
            "range": "stddev: 0.00020674992430418104",
            "extra": "mean: 11.100116458823429 msec\nrounds: 85"
          },
          {
            "name": "benchmarks/test_spawn_capture.py::test_spawn_capture_subprocess",
            "value": 92.0741966102432,
            "unit": "iter/sec",
            "range": "stddev: 0.00024932217538591896",
            "extra": "mean: 10.860806141302248 msec\nrounds: 92"
          },
          {
            "name": "benchmarks/test_spawn_capture.py::test_spawn_capture_asyncio_subprocess",
            "value": 89.7642676697594,
            "unit": "iter/sec",
            "range": "stddev: 0.0002866403300182542",
            "extra": "mean: 11.140290295454491 msec\nrounds: 88"
          },
          {
            "name": "benchmarks/test_streaming_throughput.py::test_stdout_lines_throughput",
            "value": 3.2228702774789864,
            "unit": "iter/sec",
            "range": "stddev: 0.008822883699753191",
            "extra": "mean: 310.2824233999968 msec\nrounds: 5"
          },
          {
            "name": "benchmarks/test_supervisor.py::test_live_supervisor_session_restarts",
            "value": 11.068302862217221,
            "unit": "iter/sec",
            "range": "stddev: 0.0012060355794871677",
            "extra": "mean: 90.34808790908694 msec\nrounds: 11"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Anton Zhelezniakou",
            "username": "ZelAnton",
            "email": "github@zelanton.net"
          },
          "committer": {
            "name": "Anton Zhelezniakou",
            "username": "ZelAnton",
            "email": "github@zelanton.net"
          },
          "id": "3755e7bba2512222114651d2f38d23472b621b8b",
          "message": "CI: Run hardening weekly and limit diagnostic artifact retention",
          "timestamp": "2026-11-01T14:09:29Z",
          "url": "https://github.com/ZelAnton/processkit-py/commit/3755e7bba2512222114651d2f38d23472b621b8b"
        },
        "date": 1797100146129,
        "tool": "pytest",
        "benches": [
          {
            "name": "benchmarks/test_aoutput_as_completed.py::test_aoutput_as_completed_throughput",
            "value": 22.021106481844292,
            "unit": "iter/sec",
            "range": "stddev: 0.0018862907746674932",
            "extra": "mean: 45.41097881818375 msec\nrounds: 22"
          },
          {
            "name": "benchmarks/test_lifecycle_events.py::test_lifecycle_events_throughput",
            "value": 38.32377620243296,
            "unit": "iter/sec",
            "range": "stddev: 0.0007879351119499082",
            "extra": "mean: 26.093462051281772 msec\nrounds: 39"
          },
          {
            "name": "benchmarks/test_output_all.py::test_output_all_concurrency[1]",
            "value": 126.91228309597541,
            "unit": "iter/sec",
            "range": "stddev: 0.00025129999185922807",
            "extra": "mean: 7.879457965812228 msec\nrounds: 117"
          },
          {
            "name": "benchmarks/test_output_all.py::test_output_all_concurrency[10]",
            "value": 33.721165361047895,
            "unit": "iter/sec",
            "range": "stddev: 0.0011065238811845482",
            "extra": "mean: 29.65496563636331 msec\nrounds: 33"
          },
          {
            "name": "benchmarks/test_output_all.py::test_output_all_concurrency[50]",
            "value": 6.884984582049601,
            "unit": "iter/sec",
            "range": "stddev: 0.004035581364044502",
            "extra": "mean: 145.24360774999855 msec\nrounds: 8"
          },
          {
            "name": "benchmarks/test_output_all.py::test_aoutput_all_concurrency[1]",
            "value": 123.45898768561874,
            "unit": "iter/sec",
            "range": "stddev: 0.00022572124028837033",
            "extra": "mean: 8.099855820512985 msec\nrounds: 117"
          },
          {
            "name": "benchmarks/test_output_all.py::test_aoutput_all_concurrency[10]",
            "value": 33.91206767349462,
            "unit": "iter/sec",
            "range": "stddev: 0.000721045470261511",
            "extra": "mean: 29.488027967742926 msec\nrounds: 31"
          },
          {
            "name": "benchmarks/test_output_all.py::test_aoutput_all_concurrency[50]",
            "value": 6.782980545217906,
            "unit": "iter/sec",
            "range": "stddev: 0.002271970578805545",
            "extra": "mean: 147.4278148571447 msec\nrounds: 7"
          },
          {
            "name": "benchmarks/test_process_group.py::test_process_group_start_exit",
            "value": 128.84890288911112,
            "unit": "iter/sec",
            "range": "stddev: 0.00020805959068336777",
            "extra": "mean: 7.7610284416671504 msec\nrounds: 120"
          },
          {
            "name": "benchmarks/test_pty.py::test_pty_output_relay",
            "value": 84.14646207120435,
            "unit": "iter/sec",
            "range": "stddev: 0.000304019635159017",
            "extra": "mean: 11.884040937500195 msec\nrounds: 80"
          },
          {
            "name": "benchmarks/test_spawn_capture.py::test_spawn_capture_processkit",
            "value": 129.55744579707678,
            "unit": "iter/sec",
            "range": "stddev: 0.00021291753343768334",
            "extra": "mean: 7.718583782257331 msec\nrounds: 124"
          },
          {
            "name": "benchmarks/test_spawn_capture.py::test_spawn_capture_subprocess",
            "value": 131.9632035133032,
            "unit": "iter/sec",
            "range": "stddev: 0.0000897961323239846",
            "extra": "mean: 7.577869992366395 msec\nrounds: 131"
          },
          {
            "name": "benchmarks/test_spawn_capture.py::test_spawn_capture_asyncio_subprocess",
            "value": 127.07977318938701,
            "unit": "iter/sec",
            "range": "stddev: 0.00018472569325503674",
            "extra": "mean: 7.869072905171933 msec\nrounds: 116"
          },
          {
            "name": "benchmarks/test_streaming_throughput.py::test_stdout_lines_throughput",
            "value": 5.439058817430121,
            "unit": "iter/sec",
            "range": "stddev: 0.0029686354114765497",
            "extra": "mean: 183.85533849999547 msec\nrounds: 6"
          },
          {
            "name": "benchmarks/test_supervisor.py::test_live_supervisor_session_restarts",
            "value": 14.430896387539311,
            "unit": "iter/sec",
            "range": "stddev: 0.0012419747509021903",
            "extra": "mean: 69.29576466666845 msec\nrounds: 15"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Anton Zhelezniakou",
            "username": "ZelAnton",
            "email": "github@zelanton.net"
          },
          "committer": {
            "name": "Anton Zhelezniakou",
            "username": "ZelAnton",
            "email": "github@zelanton.net"
          },
          "id": "3755e7bba2512222114651d2f38d23472b621b8b",
          "message": "CI: Run hardening weekly and limit diagnostic artifact retention",
          "timestamp": "2026-11-01T14:09:29Z",
          "url": "https://github.com/ZelAnton/processkit-py/commit/3755e7bba2512222114651d2f38d23472b621b8b"
        },
        "date": 1797672761835,
        "tool": "pytest",
        "benches": [
          {
            "name": "benchmarks/test_aoutput_as_completed.py::test_aoutput_as_completed_throughput",
            "value": 14.659247567721332,
            "unit": "iter/sec",
            "range": "stddev: 0.009168220031369606",
            "extra": "mean: 68.21632525000342 msec\nrounds: 16"
          },
          {
            "name": "benchmarks/test_lifecycle_events.py::test_lifecycle_events_throughput",
            "value": 26.711762485076616,
            "unit": "iter/sec",
            "range": "stddev: 0.002415486289089218",
            "extra": "mean: 37.43669106666705 msec\nrounds: 30"
          },
          {
            "name": "benchmarks/test_output_all.py::test_output_all_concurrency[1]",
            "value": 96.5491472744847,
            "unit": "iter/sec",
            "range": "stddev: 0.0002502363771894627",
            "extra": "mean: 10.357419285714112 msec\nrounds: 91"
          },
          {
            "name": "benchmarks/test_output_all.py::test_output_all_concurrency[10]",
            "value": 25.46405221923416,
            "unit": "iter/sec",
            "range": "stddev: 0.0009524338027535459",
            "extra": "mean: 39.27104733333269 msec\nrounds: 27"
          },
          {
            "name": "benchmarks/test_output_all.py::test_output_all_concurrency[50]",
            "value": 5.13617337440857,
            "unit": "iter/sec",
            "range": "stddev: 0.002515408695776361",
            "extra": "mean: 194.69747749999775 msec\nrounds: 6"
          },
          {
            "name": "benchmarks/test_output_all.py::test_aoutput_all_concurrency[1]",
            "value": 94.37885877453337,
            "unit": "iter/sec",
            "range": "stddev: 0.0003031420462950032",
            "extra": "mean: 10.5955932608695 msec\nrounds: 92"
          },
          {
            "name": "benchmarks/test_output_all.py::test_aoutput_all_concurrency[10]",
            "value": 25.278610883552794,
            "unit": "iter/sec",
            "range": "stddev: 0.0011606233704527257",
            "extra": "mean: 39.55913576923 msec\nrounds: 26"
          },
          {
            "name": "benchmarks/test_output_all.py::test_aoutput_all_concurrency[50]",
            "value": 5.0949324237968305,
            "unit": "iter/sec",
            "range": "stddev: 0.0018619799536660124",
            "extra": "mean: 196.2734570000014 msec\nrounds: 6"
          },
          {
            "name": "benchmarks/test_process_group.py::test_process_group_start_exit",
            "value": 96.01655544416248,
            "unit": "iter/sec",
            "range": "stddev: 0.00031632902761481155",
            "extra": "mean: 10.414870595743675 msec\nrounds: 94"
          },
          {
            "name": "benchmarks/test_pty.py::test_pty_output_relay",
            "value": 60.738201736519834,
            "unit": "iter/sec",
            "range": "stddev: 0.000734974858190792",
            "extra": "mean: 16.464102844828442 msec\nrounds: 58"
          },
          {
            "name": "benchmarks/test_spawn_capture.py::test_spawn_capture_processkit",
            "value": 96.86142265188079,
            "unit": "iter/sec",
            "range": "stddev: 0.000331415747307836",
            "extra": "mean: 10.324027591397169 msec\nrounds: 93"
          },
          {
            "name": "benchmarks/test_spawn_capture.py::test_spawn_capture_subprocess",
            "value": 98.78363357008968,
            "unit": "iter/sec",
            "range": "stddev: 0.00030205000202454134",
            "extra": "mean: 10.123134408600922 msec\nrounds: 93"
          },
          {
            "name": "benchmarks/test_spawn_capture.py::test_spawn_capture_asyncio_subprocess",
            "value": 97.46646090262117,
            "unit": "iter/sec",
            "range": "stddev: 0.00018317042194123764",
            "extra": "mean: 10.259939580643037 msec\nrounds: 93"
          },
          {
            "name": "benchmarks/test_streaming_throughput.py::test_stdout_lines_throughput",
            "value": 3.5925766511057686,
            "unit": "iter/sec",
            "range": "stddev: 0.0099461082517394",
            "extra": "mean: 278.35175060000665 msec\nrounds: 5"
          },
          {
            "name": "benchmarks/test_supervisor.py::test_live_supervisor_session_restarts",
            "value": 11.107889730523258,
            "unit": "iter/sec",
            "range": "stddev: 0.004542039975099566",
            "extra": "mean: 90.02610075000206 msec\nrounds: 12"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Anton Zhelezniakou",
            "username": "ZelAnton",
            "email": "github@zelanton.net"
          },
          "committer": {
            "name": "Anton Zhelezniakou",
            "username": "ZelAnton",
            "email": "github@zelanton.net"
          },
          "id": "3755e7bba2512222114651d2f38d23472b621b8b",
          "message": "CI: Run hardening weekly and limit diagnostic artifact retention",
          "timestamp": "2026-11-01T14:09:29Z",
          "url": "https://github.com/ZelAnton/processkit-py/commit/3755e7bba2512222114651d2f38d23472b621b8b"
        },
        "date": 1798280157390,
        "tool": "pytest",
        "benches": [
          {
            "name": "benchmarks/test_aoutput_as_completed.py::test_aoutput_as_completed_throughput",
            "value": 22.230396524278838,
            "unit": "iter/sec",
            "range": "stddev: 0.0015384021103712862",
            "extra": "mean: 44.9834531249973 msec\nrounds: 16"
          },
          {
            "name": "benchmarks/test_lifecycle_events.py::test_lifecycle_events_throughput",
            "value": 39.405550938931,
            "unit": "iter/sec",
            "range": "stddev: 0.00041575155340493837",
            "extra": "mean: 25.37713535714185 msec\nrounds: 42"
          },
          {
            "name": "benchmarks/test_output_all.py::test_output_all_concurrency[1]",
            "value": 128.35730495446793,
            "unit": "iter/sec",
            "range": "stddev: 0.0002656284783836833",
            "extra": "mean: 7.790752543104026 msec\nrounds: 116"
          },
          {
            "name": "benchmarks/test_output_all.py::test_output_all_concurrency[10]",
            "value": 33.644783489919874,
            "unit": "iter/sec",
            "range": "stddev: 0.000954060638786794",
            "extra": "mean: 29.722289647059384 msec\nrounds: 34"
          },
          {
            "name": "benchmarks/test_output_all.py::test_output_all_concurrency[50]",
            "value": 7.018810145352039,
            "unit": "iter/sec",
            "range": "stddev: 0.0023850557669365183",
            "extra": "mean: 142.47429112500143 msec\nrounds: 8"
          },
          {
            "name": "benchmarks/test_output_all.py::test_aoutput_all_concurrency[1]",
            "value": 124.99587311577793,
            "unit": "iter/sec",
            "range": "stddev: 0.00021047519658989812",
            "extra": "mean: 8.000264129310462 msec\nrounds: 116"
          },
          {
            "name": "benchmarks/test_output_all.py::test_aoutput_all_concurrency[10]",
            "value": 33.3160090422864,
            "unit": "iter/sec",
            "range": "stddev: 0.0010899205065702715",
            "extra": "mean: 30.015599969694698 msec\nrounds: 33"
          },
          {
            "name": "benchmarks/test_output_all.py::test_aoutput_all_concurrency[50]",
            "value": 6.934321220311313,
            "unit": "iter/sec",
            "range": "stddev: 0.003626917807489129",
            "extra": "mean: 144.21022162499497 msec\nrounds: 8"
          },
          {
            "name": "benchmarks/test_process_group.py::test_process_group_start_exit",
            "value": 130.11411864442303,
            "unit": "iter/sec",
            "range": "stddev: 0.00020727038808449337",
            "extra": "mean: 7.68556103225668 msec\nrounds: 124"
          },
          {
            "name": "benchmarks/test_pty.py::test_pty_output_relay",
            "value": 85.78142862235451,
            "unit": "iter/sec",
            "range": "stddev: 0.0003624510525716849",
            "extra": "mean: 11.657534924050001 msec\nrounds: 79"
          },
          {
            "name": "benchmarks/test_spawn_capture.py::test_spawn_capture_processkit",
            "value": 128.34478255222868,
            "unit": "iter/sec",
            "range": "stddev: 0.00020948002217580455",
            "extra": "mean: 7.791512674798913 msec\nrounds: 123"
          },
          {
            "name": "benchmarks/test_spawn_capture.py::test_spawn_capture_subprocess",
            "value": 130.20533384220604,
            "unit": "iter/sec",
            "range": "stddev: 0.0001413048760926692",
            "extra": "mean: 7.680176921261041 msec\nrounds: 127"
          },
          {
            "name": "benchmarks/test_spawn_capture.py::test_spawn_capture_asyncio_subprocess",
            "value": 128.26116361513505,
            "unit": "iter/sec",
            "range": "stddev: 0.0001667196159699096",
            "extra": "mean: 7.796592295081893 msec\nrounds: 122"
          },
          {
            "name": "benchmarks/test_streaming_throughput.py::test_stdout_lines_throughput",
            "value": 5.867005120372265,
            "unit": "iter/sec",
            "range": "stddev: 0.0018606275359619301",
            "extra": "mean: 170.44471233332578 msec\nrounds: 6"
          },
          {
            "name": "benchmarks/test_supervisor.py::test_live_supervisor_session_restarts",
            "value": 14.893241196145253,
            "unit": "iter/sec",
            "range": "stddev: 0.0013479339246681556",
            "extra": "mean: 67.14455146666296 msec\nrounds: 15"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Anton Zhelezniakou",
            "username": "ZelAnton",
            "email": "github@zelanton.net"
          },
          "committer": {
            "name": "Anton Zhelezniakou",
            "username": "ZelAnton",
            "email": "github@zelanton.net"
          },
          "id": "3755e7bba2512222114651d2f38d23472b621b8b",
          "message": "CI: Run hardening weekly and limit diagnostic artifact retention",
          "timestamp": "2026-11-01T14:09:29Z",
          "url": "https://github.com/ZelAnton/processkit-py/commit/3755e7bba2512222114651d2f38d23472b621b8b"
        },
        "date": 1798860368575,
        "tool": "pytest",
        "benches": [
          {
            "name": "benchmarks/test_aoutput_as_completed.py::test_aoutput_as_completed_throughput",
            "value": 16.087113618524665,
            "unit": "iter/sec",
            "range": "stddev: 0.0014274280826858188",
            "extra": "mean: 62.161555124996326 msec\nrounds: 16"
          },
          {
            "name": "benchmarks/test_lifecycle_events.py::test_lifecycle_events_throughput",
            "value": 22.467203107090086,
            "unit": "iter/sec",
            "range": "stddev: 0.004266047714748826",
            "extra": "mean: 44.50932299999661 msec\nrounds: 27"
          },
          {
            "name": "benchmarks/test_output_all.py::test_output_all_concurrency[1]",
            "value": 94.26096203894873,
            "unit": "iter/sec",
            "range": "stddev: 0.000173222836184444",
            "extra": "mean: 10.608845680853532 msec\nrounds: 94"
          },
          {
            "name": "benchmarks/test_output_all.py::test_output_all_concurrency[10]",
            "value": 24.1545106521516,
            "unit": "iter/sec",
            "range": "stddev: 0.0010003925808198357",
            "extra": "mean: 41.40013492307796 msec\nrounds: 26"
          },
          {
            "name": "benchmarks/test_output_all.py::test_output_all_concurrency[50]",
            "value": 4.867660224785169,
            "unit": "iter/sec",
            "range": "stddev: 0.001103196186652563",
            "extra": "mean: 205.4375107999931 msec\nrounds: 5"
          },
          {
            "name": "benchmarks/test_output_all.py::test_aoutput_all_concurrency[1]",
            "value": 92.51895262697987,
            "unit": "iter/sec",
            "range": "stddev: 0.00020442471345718426",
            "extra": "mean: 10.808596202248678 msec\nrounds: 89"
          },
          {
            "name": "benchmarks/test_output_all.py::test_aoutput_all_concurrency[10]",
            "value": 24.235507493211493,
            "unit": "iter/sec",
            "range": "stddev: 0.0008349506225409385",
            "extra": "mean: 41.261772640003755 msec\nrounds: 25"
          },
          {
            "name": "benchmarks/test_output_all.py::test_aoutput_all_concurrency[50]",
            "value": 4.853217315400561,
            "unit": "iter/sec",
            "range": "stddev: 0.0013506391007318866",
            "extra": "mean: 206.04888159999177 msec\nrounds: 5"
          },
          {
            "name": "benchmarks/test_process_group.py::test_process_group_start_exit",
            "value": 95.01958097011627,
            "unit": "iter/sec",
            "range": "stddev: 0.00012622848776950427",
            "extra": "mean: 10.524146599999224 msec\nrounds: 90"
          },
          {
            "name": "benchmarks/test_pty.py::test_pty_output_relay",
            "value": 56.07430073376167,
            "unit": "iter/sec",
            "range": "stddev: 0.00048563382260570764",
            "extra": "mean: 17.83348141509524 msec\nrounds: 53"
          },
          {
            "name": "benchmarks/test_spawn_capture.py::test_spawn_capture_processkit",
            "value": 94.24513677715342,
            "unit": "iter/sec",
            "range": "stddev: 0.00016891899941456583",
            "extra": "mean: 10.610627075267999 msec\nrounds: 93"
          },
          {
            "name": "benchmarks/test_spawn_capture.py::test_spawn_capture_subprocess",
            "value": 95.29546241591369,
            "unit": "iter/sec",
            "range": "stddev: 0.0001780646804840859",
            "extra": "mean: 10.49367907608796 msec\nrounds: 92"
          },
          {
            "name": "benchmarks/test_spawn_capture.py::test_spawn_capture_asyncio_subprocess",
            "value": 91.22921107263178,
            "unit": "iter/sec",
            "range": "stddev: 0.0002809107110385977",
            "extra": "mean: 10.961401378379277 msec\nrounds: 74"
          },
          {
            "name": "benchmarks/test_streaming_throughput.py::test_stdout_lines_throughput",
            "value": 2.6905692621100195,
            "unit": "iter/sec",
            "range": "stddev: 0.019147642340408274",
            "extra": "mean: 371.66855879999616 msec\nrounds: 5"
          },
          {
            "name": "benchmarks/test_supervisor.py::test_live_supervisor_session_restarts",
            "value": 11.40586931663578,
            "unit": "iter/sec",
            "range": "stddev: 0.0007681833350922691",
            "extra": "mean: 87.67415900000468 msec\nrounds: 12"
          }
        ]
      }
    ]
  }
}