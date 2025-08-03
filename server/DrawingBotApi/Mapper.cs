using AutoMapper;
using DrawingBotApi.DTO;
using DrawingBotApi.Models;

namespace MyShop
{
    public class Mapper:Profile
    {
        public Mapper()
        {

            CreateMap<DrawingDTO, Drawing>().ReverseMap();
            CreateMap<DrawingCommandDTO, DrawingCommand>().ReverseMap();
            CreateMap<UserDTO, User>().ReverseMap();




        }
    }
}
